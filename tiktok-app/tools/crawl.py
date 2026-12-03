#!/usr/bin/env python3
"""Collect what YouTube lines up in its Shorts feed for a signed-out viewer.

The app is a static page and YouTube refuses these calls from a browser on
another site, so this runs on a schedule and saves the result as feed.json:

  start   the Shorts feed YouTube opens with, in YouTube's order
  videos  every Short seen, with the Shorts YouTube plays after it

Only Shorts that YouTube marks as playable in an embed are kept.
"""

import argparse
import base64
import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

API = "https://www.youtube.com/youtubei/v1/"
AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
CONTEXT = {"client": {"clientName": "WEB", "clientVersion": "2.20261201.01.00", "hl": "en", "gl": "GB"}}
AVATAR_HOST = "https://yt3.ggpht.com/"
MAX_SECONDS = 185
MAX_VIDEOS = 4000
MAX_START = 320

# Row layout in feed.json: title, channel name, handle, channel id, avatar, hour added, next ids
TITLE, NAME, HANDLE, CHANNEL, AVATAR, ADDED, NEXT = range(7)


def post(path, body):
    request = urllib.request.Request(
        API + path + "?prettyPrint=false",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "User-Agent": AGENT},
    )
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=25) as response:
                return json.loads(response.read())
        except urllib.error.HTTPError as error:
            if error.code < 500 and error.code != 429:
                return {}
        except (OSError, ValueError):
            pass
        time.sleep(1.5 * (attempt + 1))
    return {}


def find(node, key):
    if isinstance(node, dict):
        if key in node:
            return node[key]
        for value in node.values():
            hit = find(value, key)
            if hit is not None:
                return hit
    elif isinstance(node, list):
        for value in node:
            hit = find(value, key)
            if hit is not None:
                return hit
    return None


def make_row(player, overlay):
    details = player.get("videoDetails") or {}
    try:
        seconds = int(details.get("lengthSeconds") or 0)
    except ValueError:
        seconds = 0
    if not details.get("title") or not details.get("author"):
        return None
    if seconds <= 0 or seconds > MAX_SECONDS or details.get("isLive"):
        return None
    bar = find(overlay, "reelChannelBarViewModel") or {}
    handle = str((bar.get("channelName") or {}).get("content") or "").lstrip("@")
    avatar = ""
    sources = ((find(bar, "avatarViewModel") or {}).get("image") or {}).get("sources") or []
    if sources:
        avatar = str(sources[0].get("url") or "")
        if avatar.startswith(AVATAR_HOST):
            avatar = avatar[len(AVATAR_HOST):]
    name = str(details["author"])
    return [
        str(details["title"])[:150],
        name[:60],
        (handle or "".join(name.split()))[:40],
        str(details.get("channelId") or ""),
        avatar,
        0,
        None,
    ]


def read_entry(entry):
    """Return (id, row). The row is None when the entry came without details, False when it can't play."""
    endpoint = (entry.get("command") or {}).get("reelWatchEndpoint") or {}
    video_id = endpoint.get("videoId")
    if not video_id or len(video_id) != 11:
        return None, None
    prefetch = endpoint.get("unserializedPrefetchData") or {}
    player = prefetch.get("playerResponse") or {}
    status = player.get("playabilityStatus") or {}
    if not status:
        return video_id, None
    if status.get("status") != "OK" or status.get("playableInEmbed") is not True:
        return video_id, False
    return video_id, make_row(player, prefetch) or False


def embeds(video_id):
    """YouTube's own embed lookup answers 401/403/404 for a video that sites can't embed."""
    url = "https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(
        "https://www.youtube.com/watch?v=" + video_id, safe="")
    request = urllib.request.Request(url, headers={"User-Agent": AGENT})
    for attempt in range(2):
        try:
            with urllib.request.urlopen(request, timeout=15) as response:
                return response.status == 200
        except urllib.error.HTTPError as error:
            if error.code in (400, 401, 403, 404):
                return False
        except OSError:
            pass
        time.sleep(1 + attempt)
    return None


def look_up(video_id):
    """Details for one Short. Returns (id, row), with False for one that can't play and None when unsure."""
    allowed = embeds(video_id)
    if allowed is False:
        return video_id, False
    if allowed is None:
        return video_id, None
    data = post("reel/reel_item_watch", {
        "context": CONTEXT,
        "playerRequest": {"videoId": video_id},
        "params": "CAUwAg%3D%3D",
        "disablePlayerResponse": False,
    })
    player = data.get("playerResponse") or {}
    if not player.get("videoDetails"):
        return video_id, None
    return video_id, make_row(player, data.get("overlay") or {}) or False


def read_page(data):
    found = [read_entry(entry) for entry in data.get("entries") or []]
    token = ((data.get("continuationEndpoint") or {}).get("continuationCommand") or {}).get("token")
    return [item for item in found if item[0]], token


def open_feed(pages):
    """One fresh visit to the Shorts feed, scrolled a few pages down."""
    first = post("reel/reel_item_watch", {
        "context": CONTEXT,
        "params": "CA8%3D",
        "inputType": "REEL_WATCH_INPUT_TYPE_SEEDLESS",
        "disablePlayerResponse": True,
    })
    token = first.get("sequenceContinuation")
    found = []
    for _ in range(pages):
        if not token:
            break
        items, token = read_page(post("reel/reel_watch_sequence", {"context": CONTEXT, "sequenceParams": token}))
        found.extend(items)
    return found


def after(video_id):
    """The Shorts YouTube plays after this one."""
    raw = b"\x0a" + bytes([len(video_id)]) + video_id.encode() + b"\x2a\x02\x18\x05\x50\x19\x68\x00"
    params = urllib.parse.quote(base64.urlsafe_b64encode(raw).decode(), safe="")
    items, _ = read_page(post("reel/reel_watch_sequence", {"context": CONTEXT, "sequenceParams": params}))
    return video_id, items


def load(path):
    try:
        with open(path, encoding="utf-8") as handle:
            data = json.load(handle)
    except (OSError, ValueError):
        return [], {}
    videos = {}
    for video_id, row in (data.get("videos") or {}).items():
        if isinstance(row, list) and len(row) == 7:
            videos[video_id] = row
    start = [video_id for video_id in data.get("start") or [] if video_id in videos]
    return start, videos


def write(path, start, videos):
    lines = [json.dumps(video_id) + ":" + json.dumps(row, ensure_ascii=False, separators=(",", ":"))
             for video_id, row in videos.items()]
    text = (
        '{"at":' + str(int(time.time())) + ',"start":' + json.dumps(start, separators=(",", ":"))
        + ',"videos":{\n' + ",\n".join(lines) + "\n}}\n"
    )
    json.loads(text)
    with open(path, "w", encoding="utf-8") as handle:
        handle.write(text)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--in", dest="source", default="feed.json")
    parser.add_argument("--out", dest="target", default="feed.json")
    parser.add_argument("--visits", type=int, default=4, help="fresh visits to the Shorts feed")
    parser.add_argument("--pages", type=int, default=5, help="pages scrolled on each visit")
    parser.add_argument("--follow", type=int, default=400, help="Shorts to ask 'what plays next' for")
    parser.add_argument("--lookup", type=int, default=800, help="most single-Short lookups in one run")
    args = parser.parse_args()

    old_start, videos = load(args.source)
    hour = int(time.time() // 3600)
    blocked = set()
    unknown = []

    def keep(items):
        """Store the rows that came with details and return every id that may still be playable."""
        ids = []
        for video_id, row in items:
            if row is False:
                blocked.add(video_id)
                continue
            if video_id in blocked:
                continue
            if video_id not in videos:
                if row is None:
                    if video_id not in unknown:
                        unknown.append(video_id)
                else:
                    row[ADDED] = hour
                    videos[video_id] = row
            ids.append(video_id)
        return ids

    def fill(limit):
        """Look up the Shorts that arrived as a bare id."""
        todo = [video_id for video_id in unknown if video_id not in videos and video_id not in blocked][:limit]
        with ThreadPoolExecutor(max_workers=6) as pool:
            keep(list(pool.map(look_up, todo)))
        for video_id in todo:
            unknown.remove(video_id)
        return len(todo)

    fresh = []
    for _ in range(args.visits):
        for video_id in keep(open_feed(args.pages)):
            if video_id not in fresh:
                fresh.append(video_id)
    looked = fill(args.lookup)
    fresh = [video_id for video_id in fresh if video_id in videos]
    if not fresh:
        print("YouTube returned no Shorts feed; keeping the last one.", file=sys.stderr)
        return 1

    # Ask about this visit's feed first, then the newest Shorts that have no follow-ups yet.
    waiting = [video_id for video_id in fresh if videos[video_id][NEXT] is None]
    waiting += [video_id for video_id in reversed(list(videos))
                if videos[video_id][NEXT] is None and video_id not in fresh]
    asked = 0
    with ThreadPoolExecutor(max_workers=6) as pool:
        for video_id, items in pool.map(after, waiting[:args.follow]):
            asked += 1
            ids = [next_id for next_id in keep(items) if next_id != video_id]
            if items:
                videos[video_id][NEXT] = list(dict.fromkeys(ids))
    looked += fill(max(0, args.lookup - looked))

    for video_id in blocked:
        videos.pop(video_id, None)
    extra = len(videos) - MAX_VIDEOS
    if extra > 0:
        for video_id in list(videos)[:extra]:
            del videos[video_id]
    for row in videos.values():
        if row[NEXT]:
            row[NEXT] = [video_id for video_id in row[NEXT] if video_id in videos]
    start = [video_id for video_id in dict.fromkeys(fresh + old_start) if video_id in videos][:MAX_START]

    write(args.target, start, videos)
    linked = sum(1 for row in videos.values() if row[NEXT])
    print(f"feed {len(fresh)} at the top, {len(start)} in start, {len(videos)} Shorts, {linked} with follow-ups, "
          f"{asked} asked, {looked} looked up, {len(blocked)} left out as unplayable")
    return 0


if __name__ == "__main__":
    sys.exit(main())

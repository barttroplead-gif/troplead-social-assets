"""Publish the same planned post to the Facebook page "Trop Lead".

Usage: python3 publish_fb.py 2026-w51 p1
Reel -> page video, several images -> one post with all photos, one image -> photo post.
Needs the Meta token (injected by the session proxy) to have pages_manage_posts.
Check before running again after an error: python3 publish_fb.py --last
"""
import json
import sys
import urllib.error

from publish import RAW, call

PAGE = "1489834747545478"


def page_token():
    for p in call("GET", "me/accounts", fields="id,access_token")["data"]:
        if p["id"] == PAGE:
            return p["access_token"]
    raise RuntimeError("page Trop Lead not found in me/accounts")


def main(week, key):
    post = json.load(open(f"{week}/posts.json"))[key]
    tok = page_token()
    urls = [f"{RAW}/{week}/{img}" for img in post["images"]]
    if post.get("reel"):
        res = call("POST", f"{PAGE}/videos", file_url=f"{RAW}/{week}/{post['reel']}",
                   description=post["caption"], access_token=tok)
    elif len(urls) == 1:
        res = call("POST", f"{PAGE}/photos", url=urls[0], caption=post["caption"], access_token=tok)
    else:
        ids = [call("POST", f"{PAGE}/photos", url=u, published="false", access_token=tok)["id"] for u in urls]
        media = {f"attached_media[{n}]": json.dumps({"media_fbid": i}) for n, i in enumerate(ids)}
        res = call("POST", f"{PAGE}/feed", message=post["caption"], access_token=tok, **media)
    print(res)


def last():
    print(call("GET", f"{PAGE}/posts", fields="created_time,permalink_url", limit=3, access_token=page_token())["data"])


if __name__ == "__main__":
    try:
        last() if sys.argv[1] == "--last" else main(*sys.argv[1:3])
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode()[:400]}")

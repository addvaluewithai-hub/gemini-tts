# Deliver and publish

## Always (no permission needed)

- Upload the film and the thumbnail (no words) to the R2 bucket:
  ```bash
  npx -y wrangler@4 r2 object put earth-report-assets/shorts-lab/<key>.mp4 --file <S>/<key>.mp4 --remote
  npx -y wrangler@4 r2 object put earth-report-assets/shorts-lab/<key>-thumb.jpg --file <S>/<key>-thumb.jpg --remote
  ```
  (Credentials come from the environment. Re-uploading under the same key replaces the file.)
- Commit the work folder and the code to your branch with clear messages and push. No pull request unless asked.
  Media files stay out of git.
- Write `transcript.md` (each line with its time, the text as spoken, an English gloss) and an `.srt` built from the
  word times of `timeline.json` (the example's `example/v2-bleach-A.ar.srt`).
- Report: the keys, duration and loudness, which take each line came from with the pitch range of the cut, what you
  checked by looking, and honestly what is still weak.

## YouTube — only when the owner says so

Uploading, making anything public or private, scheduling, and commenting as the channel all need the owner's
explicit go-ahead in the conversation. A comment needs his approval of that text.

**Access.** `video/youtube_upload.py` mints access tokens from a refresh token in `~/.config/yt-upload/token.json`
(Arabic channel) or another file named by `YT_TOKEN_FILE` (the English channel used `token-en.json`). If there is
no token, build a consent link from `YT_CLIENT_ID` (in the environment) — redirect
`https://developers.google.com/oauthplayground`, `response_type=code`, `access_type=offline`, `prompt=consent`,
scopes `https://www.googleapis.com/auth/youtube`, `…/youtube.upload`, `…/youtube.force-ssl` — send it to the owner,
ask him to choose the right channel and paste back the code (it starts with `4/` and expires in minutes), then:
```bash
printf '%s' '<code>' | YT_TOKEN_FILE=~/.config/yt-upload/<file>.json python3 video/youtube_upload.py auth-code \
  --redirect-uri https://developers.google.com/oauthplayground
```
Before any upload, read `channels?part=snippet&mine=true` and confirm the channel:
تقرير الأرض `UCtQH2t_5JHWTMqV2JFLj7cw` (@earth-report-ar), Earth Report `UCgy2MuBBZoqIgbi8SWoIWjw` (@earth-report-en).

**Upload.** Put title (≤ 100 characters, with #Shorts), description (the rule, what to do, the closing question,
the sources with URLs, hashtags), tags and an optional `en` title/description into
`<work folder>/youtube/shorts.json` (see `example/youtube/shorts.json`), then:
```bash
python3 video/youtube_upload.py short <work folder> <key> <S>/<key>.mp4 --privacy public   # or private / --publish-at
```
This uploads the video only. Set the thumbnail (`POST upload/youtube/v3/thumbnails/set?videoId=…`) and the captions
(`POST upload/youtube/v3/captions`, multipart with the `.srt`) through `youtube_upload.curl(...)` afterwards. The
English channel refused custom thumbnails (403) until it is phone-verified.

**Privacy changes.** Read each video's current `status` first, then `PUT videos?part=status` with the fields you read
plus the new `privacyStatus`. Write what each video was before into `youtube/privacy-change-<date>.json` so it can
be undone. (On 28 Nov the owner made every other Short private and left the bleach Short as the only public one.)

**Comments.** Read with `commentThreads?part=snippet,replies&videoId=…`. Suggest replies in Peek's voice; post only
the text the owner approved. Remind him to pin the question as a comment (pinning is not in the API).

**Numbers.** `videos?part=statistics` gives views, likes and comments. Retention and watch time need the YouTube
Analytics scope, which the current tokens do not have — ask the owner for a screenshot or a new consent.
What we saw: the Arabic Short got 1,061 views in its first 4 hours and then slowed (about 1,200 after a day, one
comment that answered the question with a number); the English one, on a new, unverified channel with 6 subscribers,
got almost no views in its first day.

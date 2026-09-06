# Junction stills for the campus film

Each file is the exact frame where one clip ends and the next should begin. Generate departing
clips from them in Flow (image to video, first frame = the still) so every handover is a match cut.

| Still | Where it sits | Generate |
| --- | --- | --- |
| 01-facade-close | end of the aerial push | a clip that starts here and pulls back or drifts, to soften the wipe into the street |
| 02-street-wide | start of the entrance push | a clip that starts here and ends looking at the façade from the air (reverse it to arrive from the aerial) |
| 03-gate-close | end of the entrance push | a clip that starts at the gate and moves inside, to replace the zoom-through |
| 04-auditorium-wide | start of the auditorium push | a clip that starts here and moves outwards, to reverse into the gate |
| 05-auditorium-close | end of the film | a clip that starts here for any future fourth section |

Prompting rules: monotonic camera motion, no people or vehicles, still foliage, same time of day as the
still, six to eight seconds, one generation per clip. Then run `scripts/extract-frames.sh <clip> <name>`
and add the entry it prints to `src/app/film/clips.ts`, choosing `wipe` or `zoom` and `reverse` as needed.

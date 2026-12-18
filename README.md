# დავალება 4

Grade scale: A 91–100, B 81–90, C 71–80, D 61–70, E 51–60, FX 41–50, F 0–40. Pass mark: 51.

Run: `node grade.js <score>`

## Test table

| Score | Expected grade | Program printed |
|---|---|---|
| 0 | F | Score: 0, grade: F, not passed. Failed - study more and try again. |
| 40 | F | Score: 40, grade: F, not passed. Failed - study more and try again. |
| 41 | FX | Score: 41, grade: FX, not passed. Almost there - you can retake. |
| 50 | FX | Score: 50, grade: FX, not passed. Almost there - you can retake. |
| 51 | E | Score: 51, grade: E, passed. Sufficient - just passed. |
| 60 | E | Score: 60, grade: E, passed. Sufficient - just passed. |
| 61 | D | Score: 61, grade: D, passed. Satisfactory. |
| 71 | C | Score: 71, grade: C, passed. Good. |
| 81 | B | Score: 81, grade: B, passed. Very good! |
| 87 | B | Score: 87, grade: B, passed. Very good! |
| 90 | B | Score: 90, grade: B, passed. Very good! |
| 91 | A | Score: 91, grade: A, passed. Excellent! |
| 100 | A | Score: 100, grade: A, passed. Excellent! |

## Terminal output

```
$ node grade.js 0
Score: 0, grade: F, not passed. Failed - study more and try again.
$ node grade.js 40
Score: 40, grade: F, not passed. Failed - study more and try again.
$ node grade.js 41
Score: 41, grade: FX, not passed. Almost there - you can retake.
$ node grade.js 50
Score: 50, grade: FX, not passed. Almost there - you can retake.
$ node grade.js 51
Score: 51, grade: E, passed. Sufficient - just passed.
$ node grade.js 60
Score: 60, grade: E, passed. Sufficient - just passed.
$ node grade.js 61
Score: 61, grade: D, passed. Satisfactory.
$ node grade.js 71
Score: 71, grade: C, passed. Good.
$ node grade.js 81
Score: 81, grade: B, passed. Very good!
$ node grade.js 87
Score: 87, grade: B, passed. Very good!
$ node grade.js 90
Score: 90, grade: B, passed. Very good!
$ node grade.js 91
Score: 91, grade: A, passed. Excellent!
$ node grade.js 100
Score: 100, grade: A, passed. Excellent!
```

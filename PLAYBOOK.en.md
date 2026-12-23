# Playbook: from scratch to a working simulator

Start with an empty folder and get the robot’s foot moving on screen. It’s a quick read, and each phase ends with a check.

## What you’ll have at the end

```
mexa-o-pe-do-robo/
├── kit/
│   ├── index.html      page and styling
│   ├── tornozelo.js    calculations
│   ├── simulador.js    rendering and controls
│   └── textos.js       Portuguese, English, and Spanish text
└── tests/
    └── tornozelo.test.js
```

```mermaid
flowchart LR
  A[Motor A] --> MA[Crank A] --> HA[Rod A] --> P[Foot]
  B[Motor B] --> MB[Crank B] --> HB[Rod B] --> P
  P --> R[Pitch and roll]
```

## Phase 1: the geometry

Place the origin at the ankle joint, with x pointing forward, y toward motor A, and z upward. Example dimensions in meters:

| Dimension | Value |
|---|---|
| Knee-to-ankle distance | 0.40 |
| Motor height | 0.32 |
| Crank length | 0.040 |
| Rod attachment offset forward of the ankle | 0.055 |
| Rod attachment offset to the side of the centerline | 0.050 |

**Prompt for the AI:** “Create `kit/tornozelo.js` using these dimensions. Write `motoresPara(ponta, lado)`. Rotate the attachment point on the foot and find the crank angle on each side that keeps the rod at the same length. If there’s no solution, return null.”

**Check:** `motoresPara(0, 0)` returns zero for both motors.

## Phase 2: the inverse calculation

**Prompt for the AI:** “Write `pePara(a, b)` using Newton’s method. Start with the foot level, calculate the motor angles with `motoresPara`, measure the error, and use the Jacobian to correct the pitch and roll. Stop when the error drops below 1e-10 or after 30 iterations.”

**Check:** `node --test tests/tornozelo.test.js`. Include these tests:

1. Equal motor angles → the foot doesn’t tilt sideways.
2. Opposite motor angles → the foot tilts sideways and its pitch barely changes.
3. Round trip: foot → motors → foot returns the original foot orientation.
4. The rod length stays the same in every position.
5. Every control value from −30° to 30° has a solution.

## Phase 3: rendering

**Prompt for the AI:** “Draw the leg on a 2D canvas without a library. Project the 3D points, render the faces from back to front, and draw the rods on top. Color motor A teal and motor B yellow, and label both motors. Dragging rotates the camera.”

**Check:** Open `kit/index.html?lang=en&a=25&b=25&vista=lado`. The toe should move down. With `b=-25&vista=frente`, the foot should tilt sideways.

## Phase 4: challenge and comparison

- **Challenge:** A ramp with the toe pitched up 12° and side A tilted down 9°. You succeed when both errors are below 1.5°. “Show the answer” uses `motoresPara`.
- **Comparison:** A mode with one motor on each ankle axis. The comparison uses mass × squared distance from the knee for the motors only.

**Check:** `?lang=en&desafio=2` shows the green ramp.

## Phase 5: publishing

Use a public GitHub repository, deploy GitHub Pages through Actions (`.github/workflows/pages.yml`), and run `git push`. The kit runs without a server, so there’s nothing to schedule.

## Troubleshooting

| Symptom | Likely cause | What to do |
|---|---|---|
| The foot disappears or jumps | The rod can’t reach that position | Reduce the control range or lengthen the crank |
| Pushing makes the toe rise | The rod is attached behind the ankle | This geometry reverses the movement. Update the text to match. |
| Faces appear in the wrong order | Large parts intersect | Split the part into smaller pieces |
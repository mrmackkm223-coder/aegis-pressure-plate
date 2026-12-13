# AEGIS S-03 Pressure Plate

The S-03 is a free animated sci-fi floor switch for doors, power systems, and puzzles. Press and release the plate in the [live preview](https://mrmackkm223-coder.github.io/aegis-pressure-plate/), then use **Download free ZIP** to get the GLB, editable Blender project, Godot 4.5.1 demo, setup notes, and asset license. Use **Download GLB** if you just need the animated model.

## Use the asset

1. Extract the download and open the included `README.md` for the asset's orientation, scale, and animation details.
2. Import the GLB into your game project. Play the pressure-plate clip forward to engage it and in reverse to release it.
3. Open the `.blend` project in Blender if you want to adapt the model or animation.
4. Open the ZIP's `godot/project.godot` in Godot 4.5.1 to try a playable example. Move the cube with A and D or the arrow keys, or click the plate to move the cube onto it and back. Press R to reset.

[Watch the Godot demo](https://www.youtube.com/watch?v=PIoeefAWEXU) to see the pressure plate respond to two objects.

The free asset can be used in commercial games. Do not redistribute or resell it as a standalone asset. See `LICENSE.txt` inside the ZIP for the full terms. The asset was made in Blender with AI-assisted Python. Barlow Condensed is distributed under the included [SIL Open Font License](media/fonts/LICENSE).

## Test a mid-motion reversal in Godot

Extract the [free S-01 switch demo](https://forgeworldgaming.itch.io/aegis-salvage-prop-pack#demo) ([ZIP mirror on GitHub](https://github.com/mrmackkm223-coder/godot-crystal-pickup-lab/raw/refs/heads/main/examples/service-switch/AEGIS-Service-Switch-Starter.zip)) separately from S-03. Open `godot/project.godot` in Godot 4.5.1 and press **F5**. Press **Space** twice within one second. The lever should reverse mid-motion.

To test the chest, wall locker, charging dock and supply crate, copy the four GLBs from the [paid AEGIS pack files](https://forgeworldgaming.itch.io/aegis-salvage-prop-pack#purchase) into `godot/owned/`. Let Godot import them, then rerun the lab.

## Custom Blender work

[Request a quote](https://docs.google.com/forms/d/e/1FAIpQLSd3O25a2BZxGk1dHL9_1sSO9ZIZ4ROgQf5vanPXQYZMF0eodQ/viewform) with what you need modeled, your target engine, what should move, and your budget if known. [View the watch and court studies](https://mrmackkm223-coder.github.io/game-art-studies/).

## Preview implementation

The page uses HTML, CSS, JavaScript, and still frames rendered in Blender. The press control plays the frames forward or in reverse and supports the keyboard. Reduced motion uses the endpoint frames directly. The first frame and ZIP download are available with JavaScript disabled.

To serve a local copy, run `python -m http.server 8080` in this directory and open `http://localhost:8080/`. The page can also be served from a project subdirectory on a static host.

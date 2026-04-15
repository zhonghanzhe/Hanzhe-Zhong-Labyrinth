Labyrinth

# Short Description
An interactive, web-based generative art installation built with p5.js and MediaPipe. It transforms human hand gestures—captured via webcam—into real-time visual mutations within an 8-bit retro arcade labyrinth. By employing a single-modal interaction design, the project explores the boundaries of physical intervention in algorithmic environments and serves as a visual metaphor for the human struggle within societal structures.

# Concept / Intent
The core concept is a digital metaphor for our existence within a vast "social labyrinth." The constantly shifting, 8-bit geometric patterns represent the rigid yet chaotic structures of society. As an interactive piece, the user's body becomes the sole controller, progressing through a choreographed emotional timeline:

Trapped (Idle): When no hands are detected, the maze breathes slowly and rhythmically, representing a quiet but oppressive order.

Grasping (Open Hand): Opening a hand triggers algorithmic chaos. The maze's breathing accelerates, colors glitch via sine-wave hashing, and black dots emerge—symbolizing the fleeting "opportunities" we desperately try to grasp.

The Prayer (Hands Together): Bringing both hands together triggers the emotional climax. The Euclidean distance between palms reaches a threshold, summoning a massive geometric eruption.

The Void (Black Hole): Following the prayer, the center tears open into a Perlin-noise-driven black hole, swallowing all colors and leaving pure void—suggesting that the escape we grasped for might just be an illusion.

# Technology Used
JavaScript Libraries: p5.js for 2D canvas rendering and generative graphics; MediaPipe Hands for real-time computer vision and landmark tracking.

# How to Run / Install
This project is deployed as a live web experience. No local installation is required. When prompted by your browser, please allow camera access.
Interact: 
·Rest your hands to observe the dormant state.
·Open your hand to trigger chaos.
·Bring both hands together (prayer gesture) to trigger the void.

# Requirements
A modern web browser with webcam support.

# Screenshots / Media
![Labyrithin](picture1.png)
![Labyrithin](picture2.png)

# Credits / Acknowledgements
Developer / Designer: Hanzhe Zhong/hzhon003@gold.ac.uk

Algorithm Inspiration: Original static Truchet logic inspired by LL (2021) Turtletoy Truchet.

Theoretical Foundation: Built upon the concepts of "Societies of Control" (Gilles Deleuze) and "Embodied Interaction" (Paul Dourish).

AI Collaboration: Generative AI was used as a pair-programming assistant to optimize high-level JavaScript syntax (e.g., array reduction for Euclidean distances) and to refine the mathematical mapping for the Perlin noise black-hole visuals.

# License
All Rights Reserved (Academic Project)

This project was developed as a university academic assignment. All rights reserved by the creator. The code, visual concepts, and underlying logic may not be reproduced, copied, modified, or distributed for any commercial or public use without explicit permission.

# Contact / Links
GitHub Repository: [https://github.com/zhonghanzhe/Hanzhe-Zhong-Labyrinth ]
Live Demo: [https://zhonghanzhe.github.io/Hanzhe-Zhong-Labyrinth/ ]
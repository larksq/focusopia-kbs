---
doc_type: short
full_text: sources/2170 - Beyond Scanpaths - Graph-Based Gaze Simulation in Dynamic Scenes.md
---

# 2170. Beyond Scanpaths: Graph-Based Gaze Simulation in Dynamic Scenes

**Source type:** CVPR 2026 accepted paper
**Paper title:** Beyond Scanpaths: Graph-Based Gaze Simulation in Dynamic Scenes
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Palmer_Beyond_Scanpaths_Graph-Based_Gaze_Simulation_in_Dynamic_Scenes_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Palmer_Beyond_Scanpaths_Graph-Based_Gaze_Simulation_in_Dynamic_Scenes_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurately modelling human attention is essential for numerous computer vision applications,
particularly in the domain of automotive safety. Existing methods typically collapse gaze into
saliency maps or scanpaths, treating gaze dynamics only implicitly. We instead formulate gaze
modelling as an autoregressive dynamical system and explicitly unroll raw gaze trajectories over
time, conditioned on both gaze history and the evolving environment. Driving scenes are represented
as gaze-centric graphs processed by the Affinity Relation Transformer (ART), a heterogeneous graph
transformer that models interactions between driver gaze, traffic objects, and road structure. We
further introduce the Object Density Network (ODN) to predict next-step gaze distributions,
capturing the stochastic and object-centric nature of attentional shifts in complex environments. We
also release Focus100, a new dataset of raw gaze data from 30 participants viewing egocentric
driving footage. Trained directly on raw gaze, without fixation filtering, our unified approach
produces more natural gaze trajectories, scanpath dynamics, and saliency maps than existing
attention models, offering valuable insights for the temporal modelling of human attention in
dynamic environments.

## Key concepts

- [[concepts/dynamic-4d-reconstruction|Dynamic 4D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/egocentric-vision|Egocentric Vision]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2170 - Beyond Scanpaths - Graph-Based Gaze Simulation in Dynamic Scenes]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Palmer, Luke, Palasek, Petar, Abdelkawy, Hazem


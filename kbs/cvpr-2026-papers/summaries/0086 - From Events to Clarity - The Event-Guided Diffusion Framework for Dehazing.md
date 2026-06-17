---
doc_type: short
full_text: sources/0086 - From Events to Clarity - The Event-Guided Diffusion Framework for Dehazing.md
---

# 0086. From Events to Clarity: The Event-Guided Diffusion Framework for Dehazing

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Events to Clarity: The Event-Guided Diffusion Framework for Dehazing
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_From_Events_to_Clarity_The_Event-Guided_Diffusion_Framework_for_Dehazing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_From_Events_to_Clarity_The_Event-Guided_Diffusion_Framework_for_Dehazing_CVPR_2026_paper.pdf

## Abstract-backed summary

Clear imaging under hazy conditions is a critical task. Prior-based and neural methods have improved
results. However, they operate on RGB frames, which suffer from limited dynamic range. Therefore,
dehazing remains ill- posed and can erase structure and illumination details. To address this, we
use event cameras for dehazing for the first time. Event cameras offer much higher HDR (120dB vs.
60dB) and microsecond latency, therefore they suit hazy scenes. In practice, transferring HDR cues
from events to frames is hard because real paired data are scarce. To tackle this, we propose an
event-guided diffusion model that utilizes the strong generative priors of diffusion mod- els to
reconstruct clear images from hazy inputs by effec- tively transferring HDR information from events.
Specifi- cally, we design an event-guided module that maps sparse HDR event features, e.g., edges,
corners, into the diffusion latent space. This clear conditioning provides precise struc- tural
guidance during generation, improves visual realism, and reduces semantic drift. For real-world
evaluation, we collect a drone dataset in heavy haze (AQI = 341) with synchronized RGB and event
sensors. Experiments on two benchmarks and our dataset achieve state-of-the-art results.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/event-cameras|Event Cameras]]
- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0086 - From Events to Clarity - The Event-Guided Diffusion Framework for Dehazing]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Ling, Lu, Yunfan, Ma, Wenzong, Yao, Huizai, Li, Pengteng, Xiong, Hui


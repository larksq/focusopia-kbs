---
doc_type: short
full_text: sources/1268 - Coupling Liquid Time-Constant Encoders with Modern Hopfield Memory.md
---

# 1268. Coupling Liquid Time-Constant Encoders with Modern Hopfield Memory

**Source type:** CVPR 2026 accepted paper
**Paper title:** Coupling Liquid Time-Constant Encoders with Modern Hopfield Memory
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Swain_Coupling_Liquid_Time-Constant_Encoders_with_Modern_Hopfield_Memory_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Swain_Coupling_Liquid_Time-Constant_Encoders_with_Modern_Hopfield_Memory_CVPR_2026_paper.pdf

## Abstract-backed summary

Continuous-time neural networks provide adaptive dynamics, but rely on a single hidden state to
encode both fast input fluctuations and longer-term context. This shared representation forces
rapidly changing inputs to overwrite slower contextual signals, causing the model to lose past
information as new observations arrive. In contrast, biological perceptual systems maintain stable
behaviour under evolving sensory input by integrating ongoing signals with stored associative
patterns rather than relying on a single evolving state.Motivated by this distinction, we study a
simple coupling of Liquid Time-Constant Networks (LTCs) with a Modern Hopfield Network (MHN) that
serves as a content-addressable memory. At each time step, the liquid state is projected into a
query, the MHN retrieves a memory vector, and the two representations are concatenated before a
readout layer. We analyse this coupling under standard norm and Lipschitz assumptions and show that
the combined representation remains bounded. We further show that the retrieval map contracts
gradients for parameters upstream of the memory query, which provides a mechanism for reducing
curvature in the loss landscape.On public time-series benchmarks, the coupled LTC-MHN model improves
mean accuracy by 2.3% over competitive recurrent and continuous-time baselines and reduces the
estimated Hessian trace by about an order of magnitude relative to a standalone LTC encoder, with
the largest gains on classification tasks and competitive performance on a regression task.
Qualitative analyses of training curves, loss landscapes, and latent embeddings support the
interpretation that Hopfield retrieval smooths optimization and encourages more compact, linearly
separable class manifolds. Code will be released upon publication.

## Key concepts

- [[concepts/embodied-navigation|Embodied Navigation]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]

## Source note

- [[sources/1268 - Coupling Liquid Time-Constant Encoders with Modern Hopfield Memory]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Swain, Bishal Ranjan, Cheoi, Kyung Joo, Ko, Jaepil


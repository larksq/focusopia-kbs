---
doc_type: short
full_text: sources/2359 - ShotDirector - Directorially Controllable Multi-Shot Video Generation with Cinematographic Transitions.md
---

# 2359. ShotDirector: Directorially Controllable Multi-Shot Video Generation with Cinematographic Transitions

**Source type:** CVPR 2026 accepted paper
**Paper title:** ShotDirector: Directorially Controllable Multi-Shot Video Generation with Cinematographic Transitions
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wu_ShotDirector_Directorially_Controllable_Multi-Shot_Video_Generation_with_Cinematographic_Transitions_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wu_ShotDirector_Directorially_Controllable_Multi-Shot_Video_Generation_with_Cinematographic_Transitions_CVPR_2026_paper.pdf

## Abstract-backed summary

Shot transitions play a pivotal role in multi-shot video generation, as they determine the overall
narrative expression and the directorial design of visual storytelling.However, recent progress has
primarily focused on low-level visual consistency across shots, neglecting how transitions are
designed and how cinematographic language contributes to coherent narrative expression. This often
leads to mere sequential shot changes without intentional film-editing patterns. To address this
limitation, we propose ShotDirector, an efficient framework that integrates parameter-level camera
control and hierarchical editing-pattern-aware prompting.Specifically, we adopt a camera control
module that incorporates 6-DoF poses and intrinsic settings to enable precise camera information
injection. In addition, a shot-aware mask mechanism is employed to introduce hierarchical prompts
aware of professional editing patterns, allowing fine-grained control over shot content. Through
this design, our framework effectively combines parameter-level conditions with high-level semantic
guidance, achieving film-like controllable shot transitions.To facilitate training and evaluation,
we construct ShotWeaver40K, a dataset that captures the priors of film-like editing patterns, and
develop a set of evaluation metrics for controllable multi-shot video generation. Extensive
experiments demonstrate the effectiveness of our framework.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2359 - ShotDirector - Directorially Controllable Multi-Shot Video Generation with Cinematographic Transitions]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wu, Xiaoxue, Chen, Xinyuan, Wang, Yaohui, Qiao, Yu


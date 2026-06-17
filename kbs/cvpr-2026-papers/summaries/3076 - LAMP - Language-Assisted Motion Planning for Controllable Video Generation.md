---
doc_type: short
full_text: sources/3076 - LAMP - Language-Assisted Motion Planning for Controllable Video Generation.md
---

# 3076. LAMP: Language-Assisted Motion Planning for Controllable Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** LAMP: Language-Assisted Motion Planning for Controllable Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kizil_LAMP_Language-Assisted_Motion_Planning_for_Controllable_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kizil_LAMP_Language-Assisted_Motion_Planning_for_Controllable_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Video generation has achieved remarkable progress in visual fidelity and controllability, enabling
conditioning on text, layout, or motion. Among these, motion control -- specifying object dynamics
and camera trajectories -- is essential for composing complex, cinematic scenes, yet existing
interfaces remain limited. We introduce LAMP, that leverages large language models (LLMs) as motion
planners to translate natural language descriptions into explicit 3D trajectories for dynamic
objects and (relatively defined) cameras. LAMP defines a motion domain-specific language (DSL),
inspired by cinematography conventions. By harnessing program synthesis capabilities of LLMs, LAMP
generates structured motion programs from natural language, which are deterministically mapped to 3D
trajectories. We construct a large-scale procedural dataset pairing natural text descriptions with
corresponding motion programs and 3D trajectories. Experiments demonstrate LAMP's improved
performance in motion controllability and alignment with user intent compared to state-of-the-art
alternatives, establishing the first framework for generating both object and camera motions
directly from natural language specifications. Video and code are available at the project page at
https://cyberiada.github.io/LAMP/ .

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3076 - LAMP - Language-Assisted Motion Planning for Controllable Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kizil, Muhammed Burak, Sanli, Enes, Mitra, Niloy J., Erdem, Erkut, Erdem, Aykut, Ceylan, Duygu


---
doc_type: short
full_text: sources/2827 - Building a Precise Video Language with Human-AI Oversight.md
---

# 2827. Building a Precise Video Language with Human-AI Oversight

**Source type:** CVPR 2026 accepted paper
**Paper title:** Building a Precise Video Language with Human-AI Oversight
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Building_a_Precise_Video_Language_with_Human-AI_Oversight_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Building_a_Precise_Video_Language_with_Human-AI_Oversight_CVPR_2026_paper.pdf

## Abstract-backed summary

Video-language models (VLMs) learn to reason about the dynamic visual world through natural
language. We introduce a suite of open datasets, benchmarks, and recipes for scalable oversight that
enable precise video captioning. First, we define a structured specification for describing
subjects, scenes, motion, spatial, and camera dynamics, grounded by hundreds of carefully defined
visual primitives developed with professional video creators such as filmmakers. Next, to curate
high-quality captions, we introduce a critique-based human-AI (CHAI) oversight framework, where
trained human experts provide correctional critiques to revise model-generated pre-captions into
improved post-captions. This division of labor improves annotation accuracy and efficiency by
offloading text generation to models, allowing humans to better focus on verification. Additionally,
these critiques and preferences between pre- and post-captions provide rich supervision for
improving open-source models (Qwen3-VL) on caption generation, reward modeling, and critique
generation through SFT, DPO, and inference-time scaling. Our ablations show that critique quality in
precision, recall, and constructiveness, ensured by our oversight framework, directly governs
downstream performance. With modest expert supervision, the resulting model outperforms even
closed-source models such as Gemini-3.1-Pro. Finally, we apply our approach to re-caption
large-scale professional videos (e.g., films, commercials, games) and fine-tune video generation
models such as Wan to better follow detailed prompts of up to 400 words, achieving finer control
over cinematography including camera motion, angle, lens, focus, point of view, and framing.
Overall, our results show that precise specification and human-AI oversight are key to achieving
professional-level video understanding and generation.

## Key concepts

- [[concepts/video-generation|Video Generation]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/video-language-understanding|Video-Language Understanding]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2827 - Building a Precise Video Language with Human-AI Oversight]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lin, Zhiqiu, Cen, Siyuan, Mitra, Chancharik, Li, Isaac, Huang, Yuhan, Ling, Yu Tong Tiffany, Wang, Hewei, Pi, Irene, Zhu, Shihang, Han, Yili, Du, Yilun, Ramanan, Deva


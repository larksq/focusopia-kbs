---
doc_type: short
full_text: sources/3092 - CodePercept - Code-Grounded Visual STEM Perception for MLLMs.md
---

# 3092. CodePercept: Code-Grounded Visual STEM Perception for MLLMs

**Source type:** CVPR 2026 accepted paper
**Paper title:** CodePercept: Code-Grounded Visual STEM Perception for MLLMs
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guan_CodePercept_Code-Grounded_Visual_STEM_Perception_for_MLLMs_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guan_CodePercept_Code-Grounded_Visual_STEM_Perception_for_MLLMs_CVPR_2026_paper.pdf

## Abstract-backed summary

When MLLMs fail at Science, Technology, Engineering, and Mathematics (STEM) visual reasoning, a
fundamental question arises: is it due to perceptual deficiencies or reasoning limitations? Through
systematic scaling analysis that independently scales perception and reasoning components, we
uncover a critical insight: scaling perception consistently outperforms scaling reasoning. This
reveals perception as the true lever limiting current STEM visual reasoning. Motivated by this
insight, our work focuses on systematically enhancing the perception capabilities of MLLMs by
establishing code as a powerful perceptual medium--executable code provides precise semantics that
naturally align with the structured nature of STEM visuals. Specifically, we construct ICC-1M, a
large-scale dataset comprising 1M Image-Caption-Code triplets that materializes this
code-as-perception paradigm through two complementary approaches: (1) Code-Grounded Caption
Generation treats executable code as ground truth for image captions, eliminating the hallucinations
inherent in existing knowledge distillation methods; (2) STEM Image-to-Code Translation prompts
models to generate reconstruction code, mitigating the ambiguity of natural language for perception
enhancement. To validate this paradigm, we further introduce STEM2Code-Eval, a novel benchmark that
directly evaluates visual perception in STEM domains. Unlike existing work relying on
problem-solving accuracy as a proxy that only measures problem-relevant understanding, our benchmark
requires comprehensive visual comprehension through executable code generation for image
reconstruction, providing deterministic and verifiable assessment. Code is available at
https://github.com/TongkunGuan/Qwen-CodePercept.

## Key concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Source note

- [[sources/3092 - CodePercept - Code-Grounded Visual STEM Perception for MLLMs]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Guan, Tongkun, Yang, Zhibo, Wan, Jianqiang, Yang, Mingkun, Guo, Zhentao, Hu, Zijian, Luo, Ruilin, Chen, Ruizhe, Jiang, Songtao, Wang, Peng, Shen, Wei, Lin, Junyang, Yang, Xiaokang


---
doc_type: short
full_text: sources/0235 - VULCAN - Tool-Augmented Multi Agents for Iterative 3D Object Arrangement.md
---

# 0235. VULCAN: Tool-Augmented Multi Agents for Iterative 3D Object Arrangement

**Source type:** CVPR 2026 accepted paper
**Paper title:** VULCAN: Tool-Augmented Multi Agents for Iterative 3D Object Arrangement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kuang_VULCAN_Tool-Augmented_Multi_Agents_for_Iterative_3D_Object_Arrangement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kuang_VULCAN_Tool-Augmented_Multi_Agents_for_Iterative_3D_Object_Arrangement_CVPR_2026_paper.pdf

## Abstract-backed summary

Despite the remarkable progress of Multimodal Large Language Models (MLLMs) in 2D vision-language
tasks, their application to complex 3D scene manipulation remains underexplored. In this paper, we
bridge this critical gap by tackling three key challenges in 3D object arrangement task using MLLMs.
First, to address the weak visual grounding of MLLMs, which struggle to link programmatic edits with
precise 3D outcomes, we introduce an MCP-based API. This shifts the interaction from brittle raw
code manipulation to more robust, function-level updates. Second, we augment the MLLM's 3D scene
understanding with a suite of specialized visual tools to analyze scene state, gather spatial
information, and validate action outcomes. This perceptual feedback loop is critical for closing the
gap between language-based updates and precise 3D-aware manipulation. Third, to manage the
iterative, error-prone updates, we propose a collaborative multi-agent framework with designated
roles for planning, execution, and verification. This decomposition allows the system to robustly
handle multi-step instructions and recover from intermediate errors. We demonstrate the
effectiveness of our approach on a diverse set of 25 complex object arrangement tasks, where it
significantly outperforms existing baselines.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]
- [[concepts/visual-grounding|Visual Grounding]]

## Source note

- [[sources/0235 - VULCAN - Tool-Augmented Multi Agents for Iterative 3D Object Arrangement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kuang, Zhengfei, Lin, Rui, Zhao, Long, Wetzstein, Gordon, Xie, Saining, Woo, Sanghyun


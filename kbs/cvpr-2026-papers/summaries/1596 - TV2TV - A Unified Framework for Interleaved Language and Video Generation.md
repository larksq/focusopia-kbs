---
doc_type: short
full_text: sources/1596 - TV2TV - A Unified Framework for Interleaved Language and Video Generation.md
---

# 1596. TV2TV: A Unified Framework for Interleaved Language and Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** TV2TV: A Unified Framework for Interleaved Language and Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Han_TV2TV_A_Unified_Framework_for_Interleaved_Language_and_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Han_TV2TV_A_Unified_Framework_for_Interleaved_Language_and_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Video generation models are rapidly advancing, but can still struggle with complex video outputs
that require significant semantic branching or repeated high-level reasoning about what should
happen next. In this paper, we introduce a new class of omni video-text models that integrate ideas
from recent LM reasoning advances to address this challenge. More specifically, we present TV2TV, a
unified generative modeling framework which decomposes video generation into an interleaved text and
video generation process. TV2TV jointly learns language modeling (next-token prediction) and video
flow matching (next-frame prediction) using a Mixture-of-Transformers architecture. At inference
time, TV2TV decides when to alternate between generating text and video frames, allowing the model
to "think in words" about subsequent content before "acting in pixels" to produce frames. This
design offloads much of the responsibility for deciding what should happen next to the language
modeling tower, enabling improved visual quality and prompt alignment of generated videos. It also
enables fine-grained controllability, allowing users to modify the video generation trajectory
through text interventions at any point in the process. In controlled experiments on video game
data, TV2TV demonstrates substantial improvements in both visual quality (preferred 91% of the time
in human evaluations vs. a comparable text-to-video model) and controllability (19 point improvement
in fine-grained instruction following accuracy vs. a "think-then-act" approach). TV2TV also scales
to natural videos, as we show by augmenting sports videos with interleaved natural language action
descriptions using VLMs. Training TV2TV on this corpus yields strong visual quality and prompt
alignment, showcasing the model's ability to reason about and generate complex real-world action
sequences. Together, these results highlight TV2TV as a promising step toward video generation with
open-ended textual reasoning and control.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1596 - TV2TV - A Unified Framework for Interleaved Language and Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Han, Xiaochuang, Emad, Youssef, Hall, Melissa, Nguyen, John, Padthe, Karthik, Robbins, Liam, Bar, Amir, Chen, Delong, Drozdzal, Michal, Elbayad, Maha, Hu, Yushi, Li, Shang-Wen, Verbeek, Jakob, Wang, XuDong, Ghazvininejad, Marjan, Zettlemoyer, Luke, Dinan, Emily


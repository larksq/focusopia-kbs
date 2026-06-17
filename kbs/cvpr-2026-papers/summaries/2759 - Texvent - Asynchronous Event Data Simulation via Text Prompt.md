---
doc_type: short
full_text: sources/2759 - Texvent - Asynchronous Event Data Simulation via Text Prompt.md
---

# 2759. Texvent: Asynchronous Event Data Simulation via Text Prompt

**Source type:** CVPR 2026 accepted paper
**Paper title:** Texvent: Asynchronous Event Data Simulation via Text Prompt
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Texvent_Asynchronous_Event_Data_Simulation_via_Text_Prompt_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Texvent_Asynchronous_Event_Data_Simulation_via_Text_Prompt_CVPR_2026_paper.pdf

## Abstract-backed summary

Current event simulation methods focus on employing videos to synthesize new event data, suffering
from costly video capture and limited scalability across viewpoints, motions, and lighting. To this
end, we propose a Text-to-event simulation framework (Texvent) that can directly generate
asynchronous event data from simple text prompts. Texvent first renders prompt-driven videos via
multimodal large language models and subsequently applies a new physical simulator to generate event
streams. Specifically, an adaptive brightness-aware frame interpolation approach is proposed to
enhance the temporal resolution of the rendered videos. A balanced logarithmic intensity comparison
strategy and a cache-based voltage refreshment mechanism are introduced into the simulator to
generate event data.To narrow the sim-to-real gap, we also introduce background activity noise
injection and dense time stamp reconstruction operations. Extensive experiments demonstrate
Texvent's superior computational efficiency and its ability to generate more realistic event data
than existing simulators.

## Key concepts

- [[concepts/event-based-vision|Event-Based Vision]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2759 - Texvent - Asynchronous Event Data Simulation via Text Prompt]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Ruofei, Duan, Peiqi, Cheung, Ka Chun, See, Simon, Shi, Boxin, Wan, Renjie


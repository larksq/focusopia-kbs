---
doc_type: source
venue: CVPR 2026
paper_index: 1027
---

# 1027. Bias at the End of the Score

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Magid_Bias_at_the_End_of_the_Score_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Magid_Bias_at_the_End_of_the_Score_CVPR_2026_paper.pdf
- Authors: Magid, Salma Abdel, Guo, Grace, Tureci, Esin, Dharmasiri, Amaya, Ramaswamy, Vikram V., Pfister, Hanspeter, Russakovsky, Olga
- Local PDF: not downloaded

## Linked summary

- [[summaries/1027 - Bias at the End of the Score]]

## Concepts

- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Reward models (RMs) are inherently non-neutral value functions designed and trained to encode
specific objectives, such as human preferences or text-image alignment. RMs have become crucial
components of text-to-image (T2I) generation systems where they are used at various stages for
dataset filtering, as evaluation metrics, as a supervisory signal during optimization of parameters,
and for post-generation safety and quality filtering of T2I outputs. While specific problems with
the integration of RMs into the T2I pipeline have been studied (e.g. reward hacking or mode
collapse), their robustness and fairness as scoring functions remains largely unknown. We conduct a
large scale audit of RM robustness with respect to demographic biases during T2I model training and
generation. We provide quantitative and qualitative evidence that while originally developed as
quality measures, RMs encode demographic biases, which cause reward-guided optimization to
disproportionately sexualize female image subjects, reinforce gender/racial stereotypes, and
collapse demographic diversity. These findings highlight shortcomings in current reward models,
challenge their reliability as quality metrics, and underscore the need for improved data collection
and training procedures to enable more robust scoring.


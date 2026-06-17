---
source_original_title: "The Laziness of the Crowd: Effort Aversion Among Raters Risks Undermining the Efficacy of X's Community Notes Program"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "community-notes-effort-aversion-1878d029"
source_nickname: "Community Notes Effort Aversion"
doc_type: short
full_text: sources/community-notes-effort-aversion-1878d029.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Community Notes Effort Aversion

## Summary
This paper examines a potential weakness in X's Community Notes system: notes attached to misinformation may be less likely to become public when the underlying claim is harder to fact-check. The authors argue that crowdsourced moderation can suffer from [[concepts/effort-aversion]] and a form of [[concepts/crowdsourced-moderation]] difficulty penalty, where raters are more willing to engage with obvious falsehoods than with plausible but misleading claims.

## Core idea
The study tests whether fact-checking difficulty affects the likelihood that a note reaches helpful/public status. The central hypothesis is that claims requiring less cognitive effort to evaluate are more likely to receive public notes, while more plausible claims that require deeper investigation are less likely to be successfully moderated.

## Data and method
- **Dataset:** 18 months of vaccine-related Community Notes data
- **Scope:** 2,250 posts
- **Survey sample:** 382 participants
- **Analysis approach:** Statistical analysis of note outcomes, plus additional checks and an LLM-assisted fact-checking pipeline to reduce alternative explanations

## Findings
- Claims perceived as **harder to fact-check** were **significantly less likely** to receive notes that became helpful/public.
- The result is consistent with **effort aversion among raters**, rather than only partisan bias or simple content quality differences.
- The authors interpret this as evidence that crowdsourced moderation may be least effective against the kind of misinformation that is most deceptive: plausible claims that demand more effort to verify.

## Implications
The paper suggests that community-based moderation systems may systematically miss high-risk misinformation because participants gravitate toward easier judgments. This creates a structural bias in moderation outcomes that could undermine platform integrity.

## Proposed directions
The authors discuss ways to mitigate this difficulty penalty in [[concepts/platform-moderation]] systems, implying that future designs may need:
- incentives for evaluating harder claims
- mechanisms that reduce verification friction
- better support for raters facing ambiguous or plausible misinformation

## Why it matters
Although the paper is about social media moderation rather than investing directly, it contributes to broader themes in [[concepts/risk-modeling]] and information-quality analysis: when systems rely on distributed human judgment, the hardest-to-evaluate cases may be the ones most likely to be systematically neglected.

## Related concepts
- [[concepts/crowdsourced-moderation]]
- [[concepts/effort-aversion]]
- [[concepts/platform-moderation]]
- [[concepts/risk-modeling]]
- [[concepts/information-quality]]

## Related Concepts
- [[concepts/moderation-difficulty-penalty]]
- [[concepts/ai-digital-platforms]]
- [[concepts/organizational-learning]]
- [[concepts/social-network-analysis]]
- [[concepts/value-of-information]]
- [[concepts/behavioral-finance]]

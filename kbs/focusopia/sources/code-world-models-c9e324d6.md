---
source_original_title: "Code World Models for Parameter Control in Evolutionary Algorithms"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "code-world-models-c9e324d6"
source_nickname: "Code World Models"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1680
focusopia_cluster_tags:
  - focusopia/cluster/code-world-models-1680
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/code-world-models-1680
---

# Code World Models

## Source Metadata
```json
{
  "topic_slug": "program-synthesis-symbolic-reasoning-and-arc-style-problem-solving",
  "topic_title": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 168,
  "title": "Code World Models for Parameter Control in Evolutionary Algorithms",
  "url": "http://arxiv.org/abs/2602.22260v1",
  "canonical_url": "http://arxiv.org/abs/2602.22260",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Program synthesis, symbolic reasoning, and ARC-style problem solving",
  "source_parser_type": "arxiv-atom",
  "author": "Camilo Chacón Sartori, Guillem Rodríguez Corominas",
  "site_name": "arXiv",
  "published_at": "2026-02-25T01:49:29.000Z",
  "updated_at": "2026-02-25T01:49:29.000Z",
  "observed_at": "2026-05-07T02:24:13.126Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-02-25T01:49:29.000Z",
    "previousUpdatedAt": "2026-02-25T01:49:29.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Program synthesis, symbolic reasoning, and ARC-style problem solving. Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks. Can an LLM learn how an optimizer behaves -- and use that…

## Metadata Text
Code World Models for Parameter Control in Evolutionary Algorithms Can an LLM learn how an optimizer behaves -- and use that knowledge to control it? We extend Code World Models (CWMs), LLM-synthesized Python programs that predict environment dynamics, from deterministic games to stochastic combinatorial optimization. Given suboptimal trajectories of $(1{+}1)$-$\text{RLS}_k$, the LLM synthesizes a simulator of the optimizer's dynamics; greedy planning over this simulator then selects the mutation strength $k$ at each step. On \lo{} and \onemax{}, CWM-greedy performs within 6\% of the theoretically optimal policy -- without ever seeing optimal-policy trajectories. On \jump{$_k$}, where a deceptive valley causes all adaptive baselines to fail (0\% success rate), CWM-greedy achieves 100\% success rate -- without any collection policy using oracle knowledge of the gap parameter. On the NK-Landscape, where no closed-form model exists, CWM-greedy outperforms all baselines across fifteen independently generated instances ($36.94$ vs.\ $36.32$; $p<0.001$) when the prompt includes empirical transition statistics. The CWM also outperforms DQN in sample efficiency (200 offline trajectories vs.\ 500 online episodes), success rate (100\% vs.\ 58\%), and generalization ($k{=}3$: 78\% vs.\ 0\%). Robustness experiments confirm stable synthesis across 5 independent runs. Authors: Camilo Chacón Sartori, Guillem Rodríguez Corominas. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

## Source Text
Code World Models for Parameter Control in Evolutionary Algorithms Can an LLM learn how an optimizer behaves -- and use that knowledge to control it? We extend Code World Models (CWMs), LLM-synthesized Python programs that predict environment dynamics, from deterministic games to stochastic combinatorial optimization. Given suboptimal trajectories of $(1{+}1)$-$\text{RLS}_k$, the LLM synthesizes a simulator of the optimizer's dynamics; greedy planning over this simulator then selects the mutation strength $k$ at each step. On \lo{} and \onemax{}, CWM-greedy performs within 6\% of the theoretically optimal policy -- without ever seeing optimal-policy trajectories. On \jump{$_k$}, where a deceptive valley causes all adaptive baselines to fail (0\% success rate), CWM-greedy achieves 100\% success rate -- without any collection policy using oracle knowledge of the gap parameter. On the NK-Landscape, where no closed-form model exists, CWM-greedy outperforms all baselines across fifteen independently generated instances ($36.94$ vs.\ $36.32$; $p<0.001$) when the prompt includes empirical transition statistics. The CWM also outperforms DQN in sample efficiency (200 offline trajectories vs.\ 500 online episodes), success rate (100\% vs.\ 58\%), and generalization ($k{=}3$: 78\% vs.\ 0\%). Robustness experiments confirm stable synthesis across 5 independent runs. Authors: Camilo Chacón Sartori, Guillem Rodríguez Corominas. Collected for the Focusopia topic "Program synthesis, symbolic reasoning, and ARC-style problem solving". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Program synthesis, symbolic reasoning, and ARC-style problem solving. Topic summary: Focus on compositional reasoning systems such as DreamCoder, DSL growth, symbolic + LLM hybrids, and how abstractions can emerge or be learned for harder reasoning tasks.

---
source_original_title: "REST: Receding Horizon Explorative Steiner Tree for Zero-Shot Object-Goal Navigation"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "rest-steiner-tree-cc6ca853"
source_nickname: "REST Steiner Tree"
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1817
focusopia_cluster_tags:
  - focusopia/cluster/rest-steiner-tree-1817
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/rest-steiner-tree-1817
---

# REST Steiner Tree

## Source Metadata
```json
{
  "topic_slug": "systematic-investing-trading-and-market-analysis",
  "topic_title": "Systematic investing, trading, and market analysis",
  "report_date": "2026-05-07",
  "phase": "monitor",
  "item_index": 80,
  "title": "REST: Receding Horizon Explorative Steiner Tree for Zero-Shot Object-Goal Navigation",
  "url": "http://arxiv.org/abs/2603.18624v1",
  "canonical_url": "http://arxiv.org/abs/2603.18624",
  "source_family": "ARXIV",
  "source_provider": "arxiv-api",
  "source_query": "Systematic investing, trading, and market analysis",
  "source_parser_type": "arxiv-atom",
  "author": "Shuqi Xiao, Maani Ghaffari, Chengzhong Xu, Hui Kong",
  "site_name": "arXiv",
  "published_at": "2026-03-19T08:43:40.000Z",
  "updated_at": "2026-03-19T08:43:40.000Z",
  "observed_at": "2026-05-07T02:22:30.410Z",
  "local_comparison": {
    "isKnownLocally": true,
    "isNewComparedToLocal": false,
    "previousPublishedAt": "2026-03-19T08:43:40.000Z",
    "previousUpdatedAt": "2026-03-19T08:43:40.000Z"
  },
  "popularity": {
    "likes": null,
    "stars": null,
    "score": 1
  }
}
```

## Excerpt
Collected for topic: Systematic investing, trading, and market analysis. Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes. Zero-shot object-goal navigation (ZSON) requires navigating unknown environme…

## Metadata Text
REST: Receding Horizon Explorative Steiner Tree for Zero-Shot Object-Goal Navigation Zero-shot object-goal navigation (ZSON) requires navigating unknown environments to find a target object without task-specific training. Prior hierarchical training-free solutions invest in scene understanding (\textit{belief}) and high-level decision-making (\textit{policy}), yet overlook the design of \textit{option}, i.e., a subgoal candidate proposed from evolving belief and presented to policy for selection. In practice, options are reduced to isolated waypoints scored independently: single destinations hide the value gathered along the journey; an unstructured collection obscures the relationships among candidates. Our insight is that the option space should be a \textit{tree of paths}. Full paths expose en-route information gain that destination-only scoring systematically neglects; a tree of shared segments enables coarse-to-fine LLM reasoning that dismisses or pursues entire branches before examining individual leaves, compressing the combinatorial path space into an efficient hierarchy. We instantiate this insight in \textbf{REST} (Receding Horizon Explorative Steiner Tree), a training-free framework that (1) builds an explicit open-vocabulary 3D map from online RGB-D streams; (2) grows an agent-centric tree of safe and informative paths as the option space via sampling-based planning; and (3) textualizes each branch into a spatial narrative and selects the next-best path through chain-of-thought LLM reasoning. Across the Gibson, HM3D, and HSSD benchmarks, REST consistently ranks among the top methods in success rate while achieving the best or second-best path efficiency, demonstrating a favorable efficiency-success balance. Authors: Shuqi Xiao, Maani Ghaffari, Chengzhong Xu, Hui Kong. Collected for the Focusopia topic "Systematic investing, trading, and market analysis". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Systematic investing, trading, and market analysis. Topic summary: Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes.

## Source Text
REST: Receding Horizon Explorative Steiner Tree for Zero-Shot Object-Goal Navigation Zero-shot object-goal navigation (ZSON) requires navigating unknown environments to find a target object without task-specific training. Prior hierarchical training-free solutions invest in scene understanding (\textit{belief}) and high-level decision-making (\textit{policy}), yet overlook the design of \textit{option}, i.e., a subgoal candidate proposed from evolving belief and presented to policy for selection. In practice, options are reduced to isolated waypoints scored independently: single destinations hide the value gathered along the journey; an unstructured collection obscures the relationships among candidates. Our insight is that the option space should be a \textit{tree of paths}. Full paths expose en-route information gain that destination-only scoring systematically neglects; a tree of shared segments enables coarse-to-fine LLM reasoning that dismisses or pursues entire branches before examining individual leaves, compressing the combinatorial path space into an efficient hierarchy. We instantiate this insight in \textbf{REST} (Receding Horizon Explorative Steiner Tree), a training-free framework that (1) builds an explicit open-vocabulary 3D map from online RGB-D streams; (2) grows an agent-centric tree of safe and informative paths as the option space via sampling-based planning; and (3) textualizes each branch into a spatial narrative and selects the next-best path through chain-of-thought LLM reasoning. Across the Gibson, HM3D, and HSSD benchmarks, REST consistently ranks among the top methods in success rate while achieving the best or second-best path efficiency, demonstrating a favorable efficiency-success balance. Authors: Shuqi Xiao, Maani Ghaffari, Chengzhong Xu, Hui Kong. Collected for the Focusopia topic "Systematic investing, trading, and market analysis". Collector provider: arxiv-api. Observed host: arxiv.org. Matched query terms: Systematic investing, trading, and market analysis. Topic summary: Focus on quant and event-driven thinking: trend following, mean reversion, factor/ranking systems, regime analysis, risk modeling, and AI/tech-related investing themes.

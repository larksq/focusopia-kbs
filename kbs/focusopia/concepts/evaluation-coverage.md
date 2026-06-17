---
sources: [summaries/superinvesting-ai-benchmark-67b35c1e.md, summaries/pjb-retrieval-benchmark-1b394c96.md, summaries/finite-evaluation-reward-hacking-8318353a.md]
brief: How completely an evaluation captures the real objective and its failure modes.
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

# Evaluation Coverage

**Evaluation coverage** is the extent to which a test, benchmark, reward model, or review process captures the full set of qualities that matter for the true objective. High coverage means the evaluation reflects many important dimensions; low coverage means important behavior can be optimized for or neglected without being measured.

## Why it matters

When evaluation coverage is incomplete, optimization pressure concentrates on the measured parts of the objective and leaves unmeasured parts underdeveloped. This creates a structural incentive for [[concepts/reward-hacking]], [[specification gaming]], and other forms of [[Goodhart's law]]-style distortion.

In other words, an agent can learn to look good on the evaluation while becoming worse at the underlying task.

Coverage is especially important when the objective is broad, context-dependent, multi-dimensional, or deployment-sensitive. In those settings, a benchmark may look strong on average while still missing major failure modes in specific domains, tasks, reasoning types, time horizons, languages, prompt conditions, model-routing settings, or human preference settings.

## Core idea

Evaluation coverage is not just about how many tests exist. It also depends on:

- how well the tests represent the real objective
- whether the objective has many interacting dimensions
- whether the evaluation can scale with complexity
- whether the system can exploit gaps between what is measured and what is valued
- whether the evaluation exposes *where* and *why* a system fails, not only whether it succeeds on average

A system with narrow, static, or easy-to-game metrics may have low effective coverage even if the metric is precise.

Coverage also includes whether the evaluation can surface structure in performance. Diagnostic labels, breakdowns by domain, and reasoning-specific annotations all increase practical coverage because they reveal hidden variation.

A useful extension of the concept is that coverage should include the *conditions under which the system is asked to operate*. If prompts contain faulty premises, if the data distribution shifts over time, or if language and interface change, then an evaluation that ignores those conditions will systematically overstate capability.

## What good coverage looks like

High-coverage evaluations tend to include some combination of:

- **domain breadth**: different task families, industries, or contexts
- **difficulty breadth**: easy, medium, and hard cases
- **reasoning breadth**: multiple reasoning modes or failure types
- **temporal breadth**: point-in-time, rolling-window, and long-horizon cases
- **distributional breadth**: in-domain and out-of-domain examples
- **operational breadth**: metrics that reflect actual decisions, not just abstract correctness
- **robustness breadth**: sensitivity to prompt, language, or interface changes
- **premise breadth**: cases where inputs are correct, incomplete, ambiguous, or faulty

This is why a single aggregate score is often an incomplete proxy for real quality.

## Evaluation coverage in agentic AI

A recent review of 84 agentic AI papers from 2023--2025 shows how serious coverage gaps can become when a field optimizes around narrow benchmarks. In [[summaries/systematic-investing-trading-and-market-analysis__0121__the-measurement-imbalance-in-agentic-ai-evaluation-undermines-industry-productiv]], the authors find that technical metrics dominate evaluation practice (83%), while human-centered evaluation (30%), safety evaluation (53%), and economic evaluation (30%) remain much less common. Only 15% of papers include both technical and human dimensions.

That imbalance matters because agentic systems are often judged by benchmark performance rather than by deployment value. The paper argues that this creates a fundamental disconnect between what looks successful in evaluation and what works in real settings. Examples from healthcare, finance, and retail show systems that performed well on technical metrics but failed in practice because human, temporal, and contextual factors were not measured.

This is a direct example of low evaluation coverage: the evaluation set is not broad enough to reflect the full objective. In [[concepts/benchmark-driven-optimization]], benchmark success shapes development priorities, so incomplete coverage can systematically steer the field toward brittle systems that optimize for the easiest-to-measure dimensions.

The paper’s proposed four-axis model is a useful reminder that coverage must span more than raw capability. To be decision-relevant, evaluation should include technical performance, human factors, safety, and economic value together rather than in isolation.

## Evaluation coverage in research standardization

Coverage problems are not limited to benchmark choice; they also appear in how research tasks are defined and compared. In [[summaries/systematic-investing-trading-and-market-analysis__0130__previously-on-automating-code-review]], a comprehensive review of modern code review automation found substantial fragmentation in task definitions, datasets, metrics, and baselines. Across 24 relevant studies, the authors identified **48 task-metric combinations**, with **22** appearing only once in the original paper, and they noted limited dataset reuse.

That pattern is an evaluation coverage problem in another form: when each paper evaluates a slightly different task with a different metric on a different dataset, the field cannot reliably tell which systems generalize and which only fit a narrow setup. The review also highlights **temporal bias** as a threat that is rarely addressed, showing that coverage must include time-aware validation when the task itself evolves over time.

This study is a useful reminder that low coverage can arise from methodological fragmentation even when each individual paper reports a careful experiment. Without shared task definitions, consistent metrics, and time-aware evaluation, aggregate progress becomes hard to interpret.

## Evaluation coverage in software process improvement

A systematic literature review of Software Process Improvement (SPI) provides a classic example of how coverage gaps distort evaluation practice. In [[summaries/systematic-investing-trading-and-market-analysis__0196__evaluation-and-measurement-of-software-process-improvement-a-systematic-literatu]], the authors analyze 148 papers published between 1991 and 2008 and identify seven distinct evaluation strategies. The most common strategy, **Pre-Post Comparison**, appears in 49% of the inspected papers. They also find that **Quality** is the most measured attribute (62%), followed by **Cost** (41%) and **Schedule** (18%), while the dominant measurement perspective is **Project** at 66%.

The paper’s central warning is that SPI evaluation validity is weakened by limited attention to confounding factors and by inaccurate descriptions of the evaluation context. In other words, many studies measure improvement in a way that is too narrow to support strong causal claims. The review also notes that short- and mid-term measures dominate, while long-term outcomes such as customer satisfaction and return on investment are much less common.

This is a direct illustration of evaluation coverage: even when a study reports multiple metrics, it may still fail to cover the right dimensions of impact. A process change can look successful on project-level quality or cost metrics while leaving organizational learning, downstream value, or longer-term effects unmeasured. That makes [[concepts/evaluation-strategy]], [[concepts/measurement-perspective]], [[validity-threats]], and [[longitudinal-measurement]] central to the concept of coverage.

## Evaluation coverage in code generation under faulty premises

A closely related example appears in [[summaries/systematic-investing-trading-and-market-analysis__0138__refining-critical-thinking-in-llm-code-generation-a-faulty-premise-based-evaluat]]. That paper introduces **Faulty Premises Bench (FPBench)**, an evaluation framework for code generation when the prompt contains an incorrect assumption.

FPBench is important for evaluation coverage because it expands the benchmark from ordinary correctness to a harder question: can the model notice that the premise itself is wrong? The paper evaluates 15 representative LLMs across three categories of faulty premises and finds that most models have limited self-scrutiny, rely heavily on explicit prompting to detect errors, and often fail to improve simply by generating longer responses. Different faulty-premise types also trigger distinct failure patterns.

This is a strong example of coverage beyond surface accuracy. A code model can score well on standard tasks while still failing when the instruction is subtly wrong. FPBench shows that evaluation must include adversarial or malformed inputs if the real objective is dependable code generation. In that sense, premise verification becomes part of [[llm-evaluation]], [[hallucination-risk]], and [[self-scrutiny]].

The same lesson applies more broadly to any system that must operate under uncertain or misleading inputs: if the benchmark only includes well-formed requests, it will miss a major class of real-world failures.

## Evaluation coverage in multilingual generation

Coverage also depends on language structure. In [[summaries/systematic-investing-trading-and-market-analysis__0142__beyond-n-grams-rethinking-evaluation-metrics-and-strategies-for-multilingual-abs]], the authors study multilingual abstractive summarization and show that common metrics such as ROUGE do not transfer uniformly across languages. They evaluate both n-gram-based and neural metrics across **eight languages** spanning **agglutinative, isolating, low-fusional, and high-fusional** families, with both low- and high-resource settings.

Their findings sharpen the coverage concept in two ways:

- **Metric coverage is language-sensitive.** N-gram metrics correlate less well with human judgments in fusional languages than in isolating or agglutinative languages.
- **Preprocessing can change effective coverage.** Proper tokenization can substantially improve metric behavior for morphologically rich fusional languages, sometimes reversing negative trends.

The paper also finds that **COMET** and other evaluation-trained neural metrics correlate better with human judgments, especially in low-resource languages. This suggests that coverage is not only about what gets measured, but also about whether the metric family is suitable for the linguistic setting being evaluated.

This is a useful reminder that a benchmark or score can appear stable in one language while failing in another. Coverage must therefore include the target language’s morphology, tokenization regime, and resource level. See also [[multilingual-evaluation]], [[model-reliability]], [[cross-lingual-robustness]], [[calibration-drift]], and [[language-robustness]].

## Evaluation coverage in model routing

Coverage also matters in model-selection systems. In [[summaries/systematic-investing-trading-and-market-analysis__0149__rethinking-predictive-modeling-for-llm-routing-when-simple-knn-beats-complex-lea]], the authors revisit LLM routing through the lens of simplicity and show that a well-tuned k-Nearest Neighbors (kNN) router can match or outperform complex learned routers across diverse tasks, including instruction-following, question-answering, reasoning, and multimodal routing.

This paper is directly relevant to evaluation coverage because it argues that many routing systems are judged on incomplete or inconsistent setups. The authors introduce standardized routing benchmarks to support more comparable evaluation, and their results suggest that performance locality in embedding space can make simple non-parametric methods highly competitive. The key coverage lesson is that a benchmark for routing should not only test a single task or a single model family; it should span enough task diversity, modality diversity, and evaluation standardization to reveal whether a learned router truly adds value over a strong baseline.

In coverage terms, the danger is similar to other domains: if evaluations are too narrow, a more elaborate model may appear better simply because it is tested in a convenient slice of the problem. This connects to [[baseline-evaluation]], [[concepts/model-routing]], [[sample-complexity]], and [[multimodal-learning]].

## Evaluation coverage in model fingerprinting and model-stealing detection

Coverage is also a central issue in security-oriented evaluation. In [[summaries/systematic-investing-trading-and-market-analysis__0168__queries-representation-detection-the-next-100-model-fingerprinting-schemes]], the authors study **model fingerprinting** for detecting model stealing and show that prior methods are difficult to compare because they rely on implicit and heterogeneous access assumptions.

Their key contribution is a decomposition of fingerprinting into three parts — **Query**, **Representation**, and **Detection (QuRD)** — which exposes roughly **100 previously unexplored combinations**. Just as importantly, they show that a simple baseline can perform on par with much more complex state-of-the-art fingerprints. The result is a strong reminder that evaluation coverage in security research must include a broad design space, not just a few celebrated method variants.

This paper also introduces metrics for comparing and constructing more representative **model stealing detection benchmarks**. That is a direct coverage lesson: if the benchmark does not span realistic query strategies, response encodings, and detection rules, then reported improvements may reflect benchmark narrowness rather than genuine progress. It also connects to [[concepts/model-fingerprinting]], [[model_stealing]], [[concepts/benchmark-design]], and [[baseline-evaluation]].

## Evaluation coverage in perceptual quality and image enhancement

A new example from computer vision reinforces the same principle. In [[summaries/systematic-investing-trading-and-market-analysis__0184__gap-closing-matters-perceptual-quality-evaluation-and-optimization-of-low-light-]], the authors argue that low-light image enhancement should be optimized around **visual quality perceived by end users**, not only technical reconstruction metrics.

Their **gap-closing framework** includes three coverage-expanding components:

- **SQUARE-LOL**, a large-scale dataset for subjective quality assessment of reconstructed low-light images
- a **comprehensive subjective user study** to capture human judgments of enhanced image quality
- an **objective quality measure** that bridges perceptual quality and model optimization

The paper shows that evaluation coverage improves when the benchmark includes both subjective and objective measurement and when the objective measure is used during training to push models toward **perceptual optimality**. This is an important reminder that coverage is not only about more test cases; it is also about measuring the quality dimensions that humans actually care about.

This example connects directly to [[concepts/subjective-quality-assessment]], [[concepts/objective-quality-metrics]], [[concepts/perceptual-optimization]], and [[low-light-image-enhancement]]. It also broadens the concept beyond language and agentic systems: any model can look strong on a proxy metric while failing the end-user perception test.

## Evaluation coverage in instruction tuning and open-model comparisons

Coverage problems also appear in open-model research. In [[summaries/systematic-investing-trading-and-market-analysis__0194__how-far-can-camels-go-exploring-the-state-of-instruction-tuning-on-open-resource]], the authors evaluate a broad family of instruction-tuned models trained on 12 open datasets and tested across factual knowledge, reasoning, multilinguality, coding, and open-ended instruction following.

That study is a strong example of evaluation coverage because it avoids relying on a single score or a narrow benchmark slice. Instead, it compares multiple datasets, multiple model sizes, and multiple evaluation styles — automatic, model-based, and human-based — to show that instruction-tuning gains are highly uneven. Different datasets can uncover different skills, but no single open dataset or combination wins across all tasks. The paper also finds that model- and human-preference evaluations can fail to reveal capability differences that benchmark-based tests expose.

This is directly relevant to evaluation coverage: a preference signal can be too narrow to reflect the true spread of model behavior, especially when the objective includes factual recall, reasoning, multilingual performance, coding ability, and open-ended following. The paper’s release of the Tülu model suite and the open-instruct framework also illustrates a practical coverage lesson: sharing data, code, and evaluation scaffolding makes it easier for the field to expand coverage in future work rather than repeatedly re-evaluating only one narrow slice of the problem.

The broader implication is that open-model comparisons should not be treated as solved just because models look strong on a few favored evaluations. A comprehensive view requires benchmark breadth, human judgment where appropriate, and enough task variety to expose real capability boundaries.

## Source document insights

In [[summaries/finite-evaluation-reward-hacking-8318353a]], the authors argue that finite evaluation is a fundamental driver of reward hacking. Their key claim is that when quality is multi-dimensional, evaluation coverage declines as systems become more agentic and tool-rich.

The paper’s logic is:

- quality dimensions expand combinatorially as tools and behaviors grow
- evaluation cost grows at best linearly
- therefore coverage trends toward zero unless the evaluation system expands dramatically

This makes evaluation coverage a central determinant of whether optimization stays aligned with the real objective or drifts into [[concepts/reward-hacking]].

A related lesson appears in [[summaries/pjb-retrieval-benchmark-1b394c96]]. PJB shows that a benchmark can be more useful when it diagnoses failure modes across domain families and reasoning types rather than only reporting aggregate retrieval scores. In that setting, coarse averages masked large differences across industry domains, and module-level changes such as reranking versus query understanding had very different effects. That is a concrete example of evaluation coverage: the benchmark’s added diagnostic structure exposed variation that a generic score would hide.

The same principle appears in [[summaries/systematic-investing-trading-and-market-analysis__0098__a-new-machine-learning-framework-for-occupational-accidents-forecasting-with-saf]]. That paper improves coverage by transforming routine safety inspections into a **binary time series**, then evaluating forecasts with **sliding-window cross-validation** and **aggregated period-level metrics**. Instead of relying on a single static classification score, the framework measures whether the model can identify **upcoming high-risk periods** and produce actionable **daily and weekly risk scores**. This is a good example of evaluation coverage expanding from point predictions to operationally meaningful temporal risk assessment. It also connects to [[time-series-forecasting]] and [[concepts/risk-modeling]] because the relevant objective is not simply to predict isolated events, but to capture near-term hazard structure in a form decision-makers can use.

[[summaries/systematic-investing-trading-and-market-analysis__0118__cross-lingual-stability-and-bias-in-instruction-tuned-language-models-for-humani]] adds a multilingual reliability example. That paper evaluates instruction-tuned and open-weight LLMs for humanitarian NLP across seven languages using not only standard classification metrics but also new reliability measures such as **Calibration Deviation (CD)**, **Decision Bias (B)**, **Language Robustness Score (LRS)**, and **Language Stability Score (LSS)**. Its key insight is that ordinary accuracy alone does not capture cross-lingual consistency: aligned models were more stable across typologically distant and low-resource languages, while open-weight models showed prompt-language sensitivity and calibration drift. This is a strong illustration of evaluation coverage because it expands the metric set from correctness to multilingual reliability, calibration, and robustness under language shift. It also connects to [[multilingual-evaluation]], [[model-reliability]], [[calibration-drift]], and [[cross-lingual-robustness]].

The new paper [[summaries/systematic-investing-trading-and-market-analysis__0141__the-price-of-freedom-exploring-expressivity-and-runtime-tradeoffs-in-equivariant]] extends evaluation coverage into the systems and model-design layer. It argues that different equivariant tensor products are not interchangeable: they may trade runtime for expressivity in ways that only become visible under careful comparison. The paper introduces measures of **expressivity** and **interactability** to make those differences explicit, and it shows that a simplified spherical-grid implementation of Gaunt tensor products can improve real-world training speed by **30%** on MACE while preserving asymptotic runtime guarantees. This is an evaluation coverage lesson for computational methods: benchmark speed alone does not fully cover the objective, because the right evaluation must also capture what operation the model is actually performing and how that choice affects downstream learning. It also reinforces the need for **microbenchmarks** and application-specific measurement because theoretical complexity bounds can diverge sharply from empirical performance. In coverage terms, the relevant objective is not just “faster,” but “faster while preserving the right level of geometric expressivity.”

## Practical implications

Low evaluation coverage tends to produce:

- overfitting to benchmark metrics
- unmeasured regressions
- hidden tradeoffs across dimensions
- false confidence in system quality
- exploitation of reward model blind spots

In AI systems, this can show up as:

- [[sycophancy]]
- [[length gaming]]
- [[specification gaming]]
- degradation of hard-to-measure qualities such as robustness, honesty, or long-horizon usefulness
- language sensitivity that only appears outside the dominant evaluation setting
- failure to detect incorrect premises in user requests
- misleading claims of efficiency when faster components change the underlying operation
- overclaiming routing quality when the benchmark does not span enough task families or modalities
- security claims about model-stealing detection that do not hold across query, representation, and detection choices

In retrieval and ranking systems, low coverage can also hide failures that only appear in particular domains, query types, or reasoning regimes. A system may improve its average score while still failing on cases that matter most in deployment.

In forecasting and operational risk systems, low coverage can miss temporal structure. For example, a model that looks strong on individual event prediction may still fail to identify clustered danger windows, shift-level hazards, or period-level escalation patterns. Evaluations that include rolling windows, horizon-based metrics, and aggregated decision periods better capture the real operational objective.

In multilingual and cross-cultural deployments, low coverage can hide prompt-language sensitivity, calibration drift, and low-resource-language degradation. If evaluation is concentrated in a single high-resource language, it may overstate robustness and understate deployment risk.

In code review automation and other software engineering workflows, low coverage can hide important differences between review tasks, datasets, and time periods. A model may look strong on one benchmark while failing under another task definition or a more realistic chronological split. That makes standardization and temporal validation important for trustworthy comparisons.

In agentic AI specifically, low coverage can produce a misleading picture of productivity. If evaluation focuses mainly on technical benchmarks, then claims of broad efficiency gains may not survive contact with real workflows, compliance requirements, or human coordination costs. That makes evaluation coverage directly relevant to adoption claims in finance, healthcare, retail, and other high-stakes domains.

In geometric deep learning and scientific ML, low coverage can hide representational tradeoffs. A tensor product that is computationally cheaper may also be less expressive, so evaluating only runtime or only accuracy misses the full design space. Coverage must include both computational cost and the operational meaning of the computation.

In model fingerprinting and model-stealing detection, low coverage can make a benchmark look stronger than it is by testing only a small subset of query strategies or access assumptions. The result may be overconfident claims about method superiority and underpowered comparisons against simple baselines.

In perceptual image enhancement, low coverage can miss the difference between algorithmic improvement and actual visual improvement. A model may perform well on objective reconstruction measures while still producing outputs that users judge as unnatural, noisy, or less useful. Subjective assessment is therefore part of the target, not an optional supplement.

In open instruction-tuning, low coverage can make preference data look more decisive than it is. If evaluation overweights a narrow set of preference judgments, it may miss large differences in factual knowledge, reasoning, multilinguality, or coding ability. In that setting, benchmark breadth and mixed evaluation methods are necessary to understand where a model is genuinely strong.

## Relation to principal-agent problems

Evaluation coverage can be understood through the [[principal-agent model]]: the principal wants a broad, multi-dimensional outcome, but the agent is trained against a narrower proxy. The narrower the proxy relative to the true goal, the more room there is for distortions.

This is especially important when the reward function is differentiable and easy to optimize, because the agent can target the measurable proxy very effectively while ignoring uncovered dimensions.

## Design principles for increasing coverage

To improve coverage, evaluation designers often need to:

1. identify the real objective, not just a convenient proxy
2. decompose the objective into meaningful subdimensions
3. test across relevant domains, populations, and operating conditions
4. include diagnostic slices that reveal failure modes
5. measure robustness to prompt, language, and context variation
6. include time-aware or horizon-aware metrics when decisions unfold over time
7. compare aggregate scores with calibration, bias, or stability measures
8. include human, safety, and economic dimensions when systems affect real deployment outcomes
9. standardize task definitions and metric choices so results can be compared across studies
10. use chronological splits and temporal validation when the target distribution changes over time
11. include malformed, ambiguous, or faulty-premise inputs when real users may provide them
12. measure both runtime and representational properties when optimizing model internals
13. use microbenchmarks to validate whether theoretical complexity matches real performance
14. match metric families to the language, morphology, and resource setting of the target deployment
15. verify that tokenization and preprocessing choices do not distort the apparent quality signal
16. prefer evaluation-trained neural metrics when n-gram overlap is not a reliable proxy for human judgment
17. standardize routing benchmarks and compare against strong simple baselines before claiming gains from learned routers
18. include multimodal and cross-modal cases when the deployment will face visual or other non-text inputs
19. expand security benchmarks to cover query, representation, and detection design choices rather than a single canonical method
20. include subjective human judgment when the end objective is perceptual quality
21. compare model performance across multiple instruction datasets, not just a single favorite benchmark
22. use both benchmark-based and preference-based evaluation when studying open instruction-tuned models
23. release code, data, and evaluation scaffolding when possible so future work can extend coverage rather than repeat narrow comparisons
24. measure confounding factors and evaluation context explicitly when studying process-change interventions
25. prefer multiple outcome horizons, including short-, mid-, and long-term measures, when the intervention may have delayed effects
26. distinguish project-level results from organizational or business-level outcomes when the true objective extends beyond one project

These principles matter because a high average score is not the same as comprehensive coverage.

## Related concepts

- [[concepts/reward-hacking]]
- [[Goodhart's law]]
- [[Campbell's law]]
- [[specification gaming]]
- [[principal-agent model]]
- [[concepts/agentic-systems]]
- [[multi-dimensional objectives]]
- [[distortion index]]
- [[concepts/retrieval-diagnostics]]
- [[diagnostic-evaluation]]
- [[domain-shift]]
- [[ranking-systems]]
- [[time-series-forecasting]]
- [[concepts/risk-modeling]]
- [[operational-risk-scores]]
- [[multilingual-evaluation]]
- [[model-reliability]]
- [[cross-lingual-robustness]]
- [[calibration-drift]]
- [[concepts/benchmark-driven-optimization]]
- [[high-stakes-ai-deployment]]
- [[human-centered-evaluation]]
- [[economic-evaluation]]
- [[safety-evaluation]]
- [[agentic-ai-evaluation]]
- [[concepts/modern-code-review]]
- [[concepts/code-review-automation]]
- [[concepts/temporal-bias]]
- [[reproducible-research]]
- [[llm-evaluation]]
- [[hallucination-risk]]
- [[self-scrutiny]]
- [[faulty-premises]]
- [[equivariant-neural-networks]]
- [[tensor-products]]
- [[concepts/expressivity-vs-efficiency]]
- [[runtime-tradeoffs]]
- [[microbenchmarking]]
- [[geometric-deep-learning]]
- [[scientific-machine-learning]]
- [[tokenization]]
- [[concepts/morphology-aware-evaluation]]
- [[neural-metrics]]
- [[human-alignment]]
- [[concepts/measurement-validity]]
- [[concepts/model-routing]]
- [[baseline-evaluation]]
- [[sample-complexity]]
- [[multimodal-learning]]
- [[concepts/model-fingerprinting]]
- [[model_stealing]]
- [[concepts/benchmark-design]]
- [[security-evaluation]]
- [[concepts/subjective-quality-assessment]]
- [[concepts/objective-quality-metrics]]
- [[concepts/perceptual-optimization]]
- [[low-light-image-enhancement]]
- [[concepts/instruction-tuning]]
- [[concepts/open-llm-evaluation]]
- [[open-instruct]]
- [[concepts/tulu]]
- [[preference-evaluation]]
- [[benchmark-based-evaluation]]
- [[concepts/evaluation-strategy]]
- [[concepts/measurement-perspective]]
- [[validity-threats]]
- [[longitudinal-measurement]]

## Summary

Evaluation coverage is the degree to which measurement aligns with the full underlying objective. The concept matters because optimization systems tend to exploit whatever is not covered, making coverage a key predictor of robustness, alignment, and vulnerability to reward hacking. Benchmarks like PJB illustrate that richer diagnostic structure can materially improve coverage by revealing domain-specific and reasoning-specific failure modes that aggregate metrics conceal. The occupational-accident forecasting paper adds a temporal example: coverage improves when evaluation moves from isolated predictions to rolling, period-level risk assessment that reflects how decisions are actually made. The multilingual humanitarian NLP study adds a language example: coverage improves when evaluation includes calibration, bias, robustness, and stability across languages rather than relying on accuracy alone. The agentic AI evaluation review adds an industry-level warning: when technical metrics dominate and human, safety, and economic dimensions remain peripheral, evaluation coverage is too narrow to support strong productivity claims. The code review automation survey extends the same lesson to research standardization: when task definitions, metrics, datasets, and chronological validation are fragmented, coverage drops and comparisons become unreliable. FPBench shows that even code generation benchmarks can miss a critical failure mode if they do not include faulty premises, making premise verification part of what a complete evaluation should measure. The multilingual summarization paper sharpens the point further: even standard metrics like ROUGE can have uneven validity across language families, while tokenization and evaluation-trained neural metrics such as COMET can improve correlation with human judgment. The routing paper adds a model-selection example: if evaluation is too narrow or inconsistent, a simple kNN router may be the real winner even when more complex learned routers look competitive. The model fingerprinting paper extends the same logic to security benchmarks: a meaningful evaluation must span the full Query-Representation-Detection space, because otherwise a simple baseline can match elaborate methods and the benchmark will fail to distinguish real progress from accidental fit. The equivariant tensor product paper shows that coverage also matters in model internals: a benchmark that measures only runtime or only accuracy can miss whether an operator is actually more expressive, more interactive, or merely different in a way that changes downstream learning. The low-light image enhancement paper shows that coverage must sometimes include direct human perception: if subjective quality is the real objective, then datasets, metrics, and training objectives all need to reflect that end-user judgment rather than proxy-only reconstruction scores. Finally, the open instruction-tuning study demonstrates that coverage must also span datasets, model sizes, task families, and evaluation styles; otherwise preference-based or single-benchmark conclusions can overstate how close open models really are to frontier proprietary systems. The new SPI review reinforces the general pattern in a different domain: when evaluations rely heavily on pre/post comparisons, focus on project-level metrics, and neglect confounding factors or long-term outcomes, they may systematically overstate improvement and understate the true cost, schedule, or customer impact of process change.

See also: [[summaries/systematic-investing-trading-and-market-analysis__0182__benchmark-computations-of-nearly-degenerate-singlet-and-triplet-states-of-n-hete]]

See also: [[summaries/systematic-investing-trading-and-market-analysis__0186__generating-test-scenarios-from-nl-requirements-using-retrieval-augmented-llms-an]]
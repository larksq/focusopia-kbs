---
sources: [summaries/polyhedral-lyapunov-mdps-71c849c9.md, summaries/energy-planning-uncertainty-fb370f55.md]
brief: Optimization under uncertainty using scenarios, recourse, and risk tradeoffs.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2248
focusopia_cluster_tags:
  - focusopia/cluster/penalty-methods-2248
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/penalty-methods-2248
---

# Stochastic Programming

## Concept
Stochastic programming is an optimization framework for decision-making under uncertainty in which uncertain quantities are modeled explicitly through probabilistic scenarios or distributions. The goal is to choose decisions that perform well in expectation, or that balance expected performance against risk, when future conditions are not fully known.

It is especially useful when uncertainty is not just noise around a single forecast, but a core part of the planning problem. In many formulations, the decision process is split into first-stage actions taken before uncertainty is revealed and second-stage recourse actions taken after outcomes become known.

Stochastic programming also appears in [[concepts/decision-making-under-uncertainty]] settings where a policy or plan must be synthesized from a structured uncertainty model. In some related control formulations, uncertainty is handled not through explicit scenarios but through dynamic-programming or Hamilton-Jacobi-Bellman (HJB) equations, including infinite-dimensional control problems with partial smoothing and lifting-based regularity methods.

## Why it matters
Stochastic programming is one of the main frameworks for [[concepts/optimization-under-uncertainty]] and is a central method in long-horizon infrastructure planning. It allows planners to reason about many possible futures instead of optimizing only for a single deterministic forecast.

In the source document, stochastic programming appears as a primary method for energy infrastructure planning under uncertainty, alongside [[concepts/robust-optimization]] and [[concepts/distributionally-robust-optimization]]. The paper uses it to frame generation and transmission expansion problems where demand shifts, extreme weather, decarbonization, and interdependent energy carriers create substantial uncertainty.

The newly added source broadens this picture by showing a related but more control-theoretic route to uncertainty-aware decision-making: solving stationary HJB equations in infinite dimensions via a [[concepts/lifting-technique]] and [[concepts/partial-smoothing]] framework. That work addresses unbounded control operators, state-dependent costs, and the lack of smoothing in the linear dynamics by lifting the problem to a trajectory space where regularity can be recovered. This leads to existence and uniqueness of regular mild solutions, a verification theorem, and synthesis of optimal feedback controls. It highlights a neighboring family of methods that also aim to make decisions under uncertainty, but with stronger emphasis on feedback synthesis and analytical regularity rather than scenario-based planning.

## Core ideas
- **Scenario representation**: uncertain inputs are modeled as a set of possible futures with probabilities.
- **Two-stage structure**: irreversible investment decisions are made first, and operational adjustments follow after uncertainty is revealed.
- **Expected-value optimization**: the objective often minimizes expected cost or maximizes expected utility across scenarios.
- **Recourse**: the model can include corrective actions after uncertainty is observed.
- **Tradeoff control**: planners can balance performance, risk, and tractability.
- **Policy synthesis under uncertainty**: in adjacent formulations such as [[concepts/interval-mdps]], the goal may be to directly synthesize a policy that meets target ranges without exhaustive frontier computation.
- **Stability-guided reasoning**: some uncertainty-aware control methods use Lyapunov-style certificates to guarantee convergence toward a target set.
- **Dynamic-programming regularity**: HJB-based control approaches seek regular solutions and optimal feedback laws, often by transforming the problem so that partial smoothing becomes available.

## In the source documents
The papers linked to this concept collectively show several complementary ways to reason under uncertainty:

- Energy planning papers use stochastic programming to represent uncertainty through scenarios and optimize expansion decisions under multiple futures.
- Related studies compare stochastic programming with [[concepts/robust-optimization]] and [[concepts/distributionally-robust-optimization]], emphasizing different ways to handle uncertain inputs.
- The HJB paper extends a lifting-based theory from evolutionary control to stationary, infinite-horizon problems in Hilbert spaces.
- That HJB result is relevant because it shows how uncertainty-aware optimization can also be framed as solving a control PDE and extracting an optimal feedback policy, not only as a scenario optimization problem.
- The HJB setting is particularly important when the system is infinite-dimensional, the control operator is unbounded, and the linear part lacks full smoothing.
- Together, these sources show a spectrum from scenario-based stochastic programming to feedback-oriented control synthesis under structural uncertainty.
- Related machine learning techniques such as [[concepts/probabilistic-forecasting]] and [[concepts/synthetic-scenario-generation]] can support stochastic models by improving scenario design and uncertainty inputs.

## Relationship to nearby concepts
- [[concepts/robust-optimization]]: uses worst-case assumptions rather than probability-weighted scenarios.
- [[concepts/distributionally-robust-optimization]]: hedges against ambiguity in the probability distribution itself.
- [[concepts/probabilistic-forecasting]]: can generate the scenario inputs used by stochastic models.
- [[concepts/synthetic-scenario-generation]]: can expand scenario sets for stress testing and planning.
- [[concepts/optimization-under-uncertainty]]: the broader umbrella concept.
- [[concepts/interval-mdps]]: a related formalism for policy synthesis under transition uncertainty.
- [[concepts/lyapunov-functions]]: can provide stability-style guarantees for synthesis under uncertainty.
- [[concepts/safe-policy-synthesis]]: a neighboring goal when policies must remain reliable under model uncertainty.
- [[concepts/hamilton-jacobi-bellman-equations]]: a control-theoretic alternative to scenario-based stochastic optimization.
- [[concepts/infinite-dimensional-control]]: the setting where lifted HJB methods become especially relevant.
- [[concepts/partial-smoothing]]: the regularity property exploited by lifting-based HJB analysis.
- [[concepts/lifting-technique]]: a reformulation strategy for recovering tractable structure in difficult control problems.

## Practical use
Stochastic programming is a good fit when:
- uncertainty can be estimated probabilistically,
- future states can be represented by a manageable number of scenarios,
- recourse actions are meaningful,
- and the planner wants solutions that are strong in expectation rather than only safe in the worst case.

It is less suitable when probabilities are unreliable or when the uncertainty space is too large to model scenaristically without simplification.

For problems where uncertainty is better expressed as bounded model variation rather than explicit scenarios, methods like interval-MDP policy synthesis, robust control-style optimization, or HJB-based feedback synthesis may be more appropriate. In infinite-dimensional control settings, lifting and partial smoothing can provide a route to well-posed stationary optimal control even when classical mild-solution theory is insufficient.

## Related source
- [[summaries/energy-planning-uncertainty-fb370f55]]
- [[summaries/polyhedral-lyapunov-mdps-71c849c9]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0318__lifting-and-partial-smoothing-for-stationary-hjb-equations-and-related-control-p]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0516__distributed-unknown-input-observers-for-discrete-time-linear-time-invariant-syst]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0538__unraveling-tensor-structures-in-correct-by-design-controller-synthesis]]

See also: [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0934__control-based-planning-over-probability-mass-function-measurements-via-robust-li]]
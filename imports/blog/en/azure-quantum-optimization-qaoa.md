---
title: "Azure Quantum Optimization with QAOA: What Works Today"
summary: "Azure Quantum optimization no longer includes ready-made solvers. See what replaced them, how to run QAOA in Q# and Python, and when to stay classical."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [azure-quantum, quantum-development-kit, q-sharp, mathematical-optimization, python]
video: LpaXCcQxwkM
video_title: "Hybrid Quantum Optimization: Solving NP-Hard Problems with QAOA"
video_date: 2026-12-26
keypoints:
  - "QAOA is a hybrid algorithm: a quantum circuit samples candidate solutions and a classical optimizer adjusts the circuit's angles."
  - "Microsoft's quantum-inspired optimization (QIO) solvers have not been available in Azure Quantum since June 30, 2023."
  - "The Toshiba optimization solvers in Azure Quantum have been deprecated since February 6, 2024."
  - "Azure Quantum sessions group the jobs of an iterative algorithm such as QAOA on a single target."
  - "QAOA returns a distribution of bitstrings, so each candidate must be decoded, checked and scored classically."
  - "From January 11, 2027, submitting Azure Quantum jobs requires the Quantum Workspace Data Contributor role."
faq:
  - q: "Can I try QAOA without an Azure subscription?"
    a: "Yes. The local simulator in the Quantum Development Kit runs Q# from Python without an Azure account. You need a subscription and an Azure Quantum workspace only when you submit jobs to a provider's simulator or hardware."
  - q: "Can I still run my old Azure Quantum QIO code?"
    a: "Not against the service. Microsoft's QIO solvers are no longer available in Azure Quantum, and the qio-samples repository on GitHub is archived and read-only. Keep your problem formulation, because the cost function can be reused, but move the solving step to a classical solver."
  - q: "Do I need the Adaptive RI target profile for QAOA?"
    a: "Not for the standard form. Basic QAOA measures all qubits at the end and changes the angles between jobs, so the Base profile is enough. Adaptive RI adds mid-circuit measurement and measurement-based control flow, and in Azure Quantum it is supported on Quantinuum targets."
  - q: "Which classical optimizer should I use with QAOA?"
    a: "COBYLA is a reasonable first choice because it needs no gradients, and it is available in SciPy. Results still depend on the starting angles and the shot count. Run several starting points and compare them before you blame the circuit."
  - q: "Does QAOA guarantee the best solution?"
    a: "No. QAOA is a heuristic that samples candidates, and a finite-depth run can miss the optimum. A frequent bitstring is only a candidate. Exact classical solvers can, given enough time, prove that a solution is optimal."
---

Azure Quantum optimization today means writing and running an algorithm such as QAOA yourself, on a simulator or on partner quantum hardware. Microsoft's ready-made quantum-inspired optimization (QIO) solvers have been unavailable since June 30, 2023. QAOA is worth learning and testing, but for production scheduling, routing or portfolio problems, use a classical solver.

## Are the Azure Quantum optimization solvers still available?

No. Microsoft's QIO solvers are unavailable in Azure Quantum, and the Toshiba solvers are deprecated. What remains are building blocks for writing your own quantum optimization algorithm.

| Component | Status | What it means for you |
|---|---|---|
| Microsoft QIO solvers | Unavailable after June 30, 2023 | Move to a classical solver |
| Toshiba solvers | Deprecated as of February 6, 2024 | Don't start a project on them |
| QDK with Q# and Python | Current | Build and simulate QAOA locally |
| Sessions | Current | Group the jobs of one QAOA run |
| Hardware providers | IonQ, Pasqal, Quantinuum, Rigetti | Check targets in your workspace |
| Batch quantum computing | Not supported, per Microsoft Learn | Submit circuits as separate jobs |

The service is still called [Azure Quantum](https://www.m365.fm/entity/azure-quantum/). The current Python package is `qdk`.

## What is QAOA?

QAOA, the Quantum Approximate Optimization Algorithm, is a hybrid algorithm for combinatorial problems. A quantum computer samples candidate solutions, and a classical computer tunes the circuit until the samples improve.

You first write the problem as a cost function over binary variables. The circuit then has two alternating parts:

- **Cost layer:** encodes the objective and any penalties for broken rules. Its angle is called gamma.
- **Mixer layer:** moves the state between candidate solutions. Its angle is called beta.

The number of repetitions is the depth, *p*. On today's hardware, every extra gate also adds noise.

MaxCut is the standard example: split the nodes of a graph into two groups so that as many edges as possible run between the groups.

## How do you run QAOA with Q# and Python?

You run QAOA as a hybrid loop: Q# defines the circuit, and Python scores the measured results, picks new angles and repeats.

This example solves MaxCut for a ring of four nodes on the local simulator. I ran it with `qdk` 1.35.0; test it in your own environment.

```python
from collections import Counter
from qdk import qsharp
from scipy.optimize import minimize

qsharp.eval("""
operation QaoaRing(gamma : Double, beta : Double) : Result[] {
    let edges = [(0, 1), (1, 2), (2, 3), (3, 0)];
    use qs = Qubit[4];
    ApplyToEach(H, qs);
    for (i, j) in edges { Rzz(gamma, qs[i], qs[j]); } // cost
    for q in qs { Rx(2.0 * beta, q); }                // mixer
    MResetEachZ(qs)
}
""")
edges = [(0, 1), (1, 2), (2, 3), (3, 0)]

def cut(bits):
    return sum(bits[i] != bits[j] for i, j in edges)

def sample(p, shots=500):
    runs = qsharp.run(f"QaoaRing({p[0]}, {p[1]})", shots=shots)
    return Counter("".join("1" if r == qsharp.Result.One else "0"
                           for r in run) for run in runs)

def cost(p):
    counts = sample(p)
    return -sum(cut(b) * n for b, n in counts.items()) / counts.total()

best = minimize(cost, x0=[0.5, 0.5], method="COBYLA",
                options={"maxiter": 40})
print(best.nfev, sample(best.x, 1000).most_common(4))
```

To run the loop in the cloud, put the jobs in a **session**, a logical grouping of jobs sent to a single target. Microsoft Learn names QAOA as a typical use case. Qubit states don't persist between iterations.

## How do you read QAOA results?

A QAOA histogram shows how often each bitstring was measured. Each bitstring is one candidate solution, and its frequency is not proof of quality.

In one of my runs, 1,000 shots returned `1010` 274 times and `0101` 258 times. Position *i* is node *i*, so both strings say the same thing: nodes 0 and 2 in one group, 1 and 3 in the other. All four edges are cut, which is the maximum. The next string, `1001`, appeared 92 times and cuts only two edges.

Check every result in three steps:

1. **Decode with a stored index map.** A reversed bit order gives you a valid-looking answer to the wrong problem.
2. **Score every candidate classically.** Recalculate the cost and check hard constraints.
3. **Compare with random sampling.** If the histogram is close to flat, the circuit has told you very little.

## Is QAOA better than a classical solver?

No general advantage of QAOA over classical solvers has been demonstrated for everyday business optimization. The published evidence is sobering:

- A 2026 preprint compared one off-the-shelf QAOA implementation, run with default settings, with the classical Goemans-Williamson algorithm on 29-node MaxCut graphs. The classical method significantly outperformed QAOA, although QAOA ran on a noiseless simulator. The authors note that this reflects the tested setup, not necessarily QAOA's full potential.
- A 2023 study in *npj Quantum Information* compared QAOA with classical solvers, including Gurobi, on MaxCut for 3-regular graphs. It concluded that an advantage on noisy devices may be difficult to achieve.
- Microsoft's own 2023 article on quantum advantage says that "more than quadratic speedup" is needed and names chemistry and materials science as fields that will benefit.

Treat promised percentage savings in overtime or congestion as unproven until someone shows the same instance, a tuned classical baseline and the total run time, including queueing.

## How do you set up Azure Quantum, and what does a QAOA run cost?

You need an Azure subscription, an Azure Quantum workspace and the right data role. In the Azure portal, select **Create a resource**, search for **Azure Quantum**, select **Create**, and choose **Quick create** or **Advanced create**. Quick create requires the **Owner** role on the subscription and also creates the storage account.

Starting January 11, 2027, users need **Quantum Workspace Data Contributor** to submit jobs, and that role or **Quantum Workspace Data Reader** to view results. Assign them under **Access control (IAM)**. If roles and scopes are new to you, read [Azure RBAC explained](https://www.m365.fm/community/u/mirko-p/blog/azure-rbac-explained-roles-scopes-assignments/). For installation and a first job, see [Getting started with Q#](https://www.m365.fm/community/u/mirko-p/blog/getting-started-with-qsharp/).

The loop drives the cost. Microsoft Learn lists a minimum price per program execution on IonQ Aria 1 of USD 97.50 with error mitigation, the default, and USD 12.4166 without. My example needed about 32 evaluations. If each one is billed as its own execution, that is at least USD 3,120 or roughly USD 397 for four nodes. My recommendation: tune the angles on a simulator and send only the final circuit to hardware. IonQ's cloud simulator is free of charge.

## When is a QAOA pilot worth it?

A QAOA pilot is worth it when the goal is learning, not savings. My rule of thumb:

- **Use a classical solver** if the result feeds a real roster, route or budget.
- **Run a QAOA pilot** if your team wants to build quantum skills on a small, well-understood problem with a known optimum.
- **Stop** if nobody can name the classical baseline you are trying to beat.

The benefit is modest: a clean problem formulation, a benchmark and people who can judge vendor claims.

## Sources

- [Introduction to hybrid quantum computing (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/hybrid-computing-overview)
- [Get started with sessions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/hybrid-computing-interactive)
- [Quantum computing providers on Azure Quantum (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/qc-target-list)
- [Quantum computing target profiles (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/quantum-computing-target-profiles)
- [Create an Azure Quantum workspace (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/how-to-create-workspace)
- [Azure Quantum pricing (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/pricing)
- [Install the Quantum Development Kit (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk)
- [IonQ provider (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/quantum/provider-ionq)
- [QIO samples, archived, with solver retirement notes (Microsoft on GitHub)](https://github.com/microsoft/qio-samples)
- [Quantum advantage: hope and hype (Microsoft Azure Quantum Blog)](https://azure.microsoft.com/en-us/blog/quantum/2023/05/01/quantum-advantage-hope-and-hype/)
- [Per-Shot Evaluation of QAOA on Max-Cut (arXiv preprint)](https://arxiv.org/pdf/2604.08367)
- [QAOA and classical MaxCut solvers compared (npj Quantum Information)](https://www.nature.com/articles/s41534-023-00718-4)

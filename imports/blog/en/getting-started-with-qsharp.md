---
title: "Getting Started with Q#: Install, Run and Submit Your First Job"
summary: "Getting started with Q# takes three steps: install the QDK extension in VS Code, run a one-qubit program on the local simulator, then submit to Azure Quantum."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [q-sharp, quantum-development-kit, azure-quantum, vs-code, python]
video: moAr4AJIsg0
video_title: "Quantum Programming for Developers: Getting Started with Q#"
video_date: 2026-12-05
keypoints:
  - "Q# is Microsoft's open-source, high-level language for quantum programs and ships as part of the Microsoft Quantum Development Kit (QDK)."
  - "The QDK installs as a VS Code extension (quantum.qsharp-lang-vscode) and, for Python work, as the qdk package, which needs Python 3.10 or later (3.11 recommended)."
  - "Running Q# on the local simulator needs no Azure account. Submitting jobs to hardware needs an Azure subscription and an Azure Quantum workspace."
  - "In Q#, qubits are always allocated in the zero state and must be back in the zero state when released, or the program fails with a runtime error."
  - "A single quantum run returns one Zero or One result. Correctness is judged from the distribution across many shots, not from one run."
  - "The QDK extension can connect to a workspace, submit the open Q# file with a job name and shot count, and show results as a histogram."
faq:
  - q: "Do I need the .NET SDK to write Q# today?"
    a: "The current Microsoft Learn install guide for the QDK lists VS Code with the QDK extension and, for Python, Python 3.10 or later (3.11 recommended) with the qdk package. It does not list the .NET SDK as a prerequisite. Older tutorials that start with a .NET project template describe an earlier version of the toolkit."
  - q: "Can I write Q# in a Jupyter notebook?"
    a: "Yes. The QDK Python package works in Python scripts and Jupyter notebooks. For notebooks, Microsoft Learn installs the jupyter extra together with ipykernel, ipympl and jupyterlab. Note that the VS Code debugger works for .qs and .qasm files, not for Q# cells in notebooks."
  - q: "What is the difference between M and MResetZ in Q#?"
    a: "M measures a qubit in the Pauli Z basis, and you still have to call Reset before the qubit is released. MResetZ from Std.Measurement measures and resets in one step. For short programs, MResetZ is the simpler choice."
  - q: "Does the QDK support languages other than Q#?"
    a: "Yes. The QDK extension adds both Q# and OpenQASM support to VS Code, and the extension can submit either the active Q# or OpenQASM program to Azure Quantum. The Python package can also be installed with a qiskit extra."
  - q: "Which Azure Quantum jobs cost money?"
    a: "That depends on the provider, target and pricing plan in your workspace. Some provider simulators are free, and providers set and can change their own prices, so Microsoft Learn tells you to verify current pricing in your workspace. To size larger algorithms first, the QDK Python package includes an open-source resource estimator."
---

Getting started with Q# means installing the Microsoft Quantum Development Kit (QDK) extension in VS Code, writing a short operation that allocates, transforms and measures a qubit, running it on the local simulator, and then submitting the same file to an Azure Quantum workspace. The local part needs no Azure account and no physics degree.

## What do you need for getting started with Q#?

Q# is a high-level, open-source programming language from Microsoft for writing quantum programs, and it is included in the [Quantum Development Kit](https://www.m365.fm/entity/quantum-development-kit/). To start, you need VS Code and the QDK extension. Python is optional.

Q# is designed to be hardware agnostic: the compiler and runtime map program qubits to physical qubits, so the same code can run on different quantum processors. It also enforces the laws of physics. You can't copy or read the state of a qubit directly, which shapes how you debug (more on that below).

| Goal | What you need | Azure account? |
|---|---|---|
| Write and run Q# locally | VS Code + QDK extension (`quantum.qsharp-lang-vscode`) | No |
| Use Q# from Python or Jupyter | Python 3.10+ (3.11 recommended) and the `qdk` package | No |
| Submit jobs to quantum hardware | Azure subscription + Azure Quantum workspace + `qdk[azure]` for Python | Yes |

Start with the VS Code extension alone. Add the Python package only when you need notebooks or want to call Q# from Python code.

## How do you install the Quantum Development Kit?

Install the QDK extension from the Visual Studio Marketplace. That is enough for Q# and OpenQASM files in VS Code. For Python 3.10 or later, Microsoft Learn installs the `qdk` package with pip and one extra per scenario:

```console
python -m pip install "qdk[azure]"
python -m pip install "qdk[qiskit]"
python -m pip install "qdk[jupyter]" ipykernel ipympl jupyterlab
```

The `azure` extra adds Azure Quantum job submission, `qiskit` adds Qiskit support (versions 1 and 2), and `jupyter` is the extra for notebook work. To update, run `pip install --upgrade "qdk[azure]"`. Use a virtual environment for the `azure` and `qiskit` extras. They install the latest Qiskit by default, which can cause problems in an existing Qiskit setup.

The current install guide does not list the .NET SDK. Older tutorials that start with a .NET project template describe an earlier toolkit, so if you hit version errors, compare against the [current install page](https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk).

## How do you write your first Q# program?

Your first Q# program has three steps: allocate a qubit, apply an operation to it, and measure it.

```qsharp
operation Main() : Result {
    use q = Qubit();   // allocated in the zero state
    H(q);              // 50% chance of Zero or One
    return MResetZ(q); // measure and reset in one step
}
```

What matters in those lines:

- **Entry point:** every Q# program needs one. The compiler starts with `Main()` if it exists. Otherwise, mark an operation with `@EntryPoint()`.
- **Namespaces are optional.** Without one, the compiler uses the file name as the namespace.
- **Allocation:** `use` and the `Qubit` type allocate qubits, which always start in the zero state.
- **Release:** a qubit must be back in the zero state when it is released. If it isn't, you get a runtime error. That is why the example uses `MResetZ`. If you use `M`, call `Reset` before the qubit goes out of scope.

Select the **Run** code lens above `Main` to run it on the local simulator. Run it several times and you will see both `Zero` and `One`, as expected. The Hadamard operation `H` puts the qubit into an equal superposition, and measurement turns it into one classical bit.

## How do you debug Q# code if you can't look at a qubit?

You debug Q# with simulator-only tools and with statistics across many runs. Measuring a qubit changes it, but the local simulator can show its state without that side effect. The QDK tools:

1. **VS Code debugger:** set breakpoints, step with F10 and F11, and watch the **Quantum State** view change as you step over `H` and `M`. This works in `.qs` and `.qasm` files.
2. **`DumpMachine()`:** writes the current state of the qubit system to the console without stopping the program. The output uses big-endian ordering.
3. **`Fact`:** ends the program with your error message if a Boolean condition is false.
4. **`CheckZero` and `CheckAllZero`:** return true only if a qubit or a qubit array is in the zero state. They are useful right before release.
5. **`@Test()`:** turns a callable without input parameters into a unit test that appears in the VS Code **Testing** menu.

`Std.Diagnostics` callables aren't compatible with QIR generation, so keep tests and checks in code that runs on simulators.

Never judge an operation from one run. Check the distribution across many simulator runs, and move to hardware only after it matches.

## How do you submit a Q# program to Azure Quantum?

You connect the QDK extension in VS Code to an Azure Quantum workspace, pick a target and send the open file as a job. The code doesn't change, only where it runs.

Prerequisites: an Azure account with an active subscription and an [Azure Quantum](https://www.m365.fm/entity/azure-quantum/) workspace with at least one provider. Starting January 11, 2027, users need the **Quantum Workspace Data Contributor** role to submit jobs, and that role or **Quantum Workspace Data Reader** to view job results. The steps in VS Code:

1. Open the Command Palette and run **QDK: Connect to an Azure Quantum workspace**.
2. Choose **Azure account**, allow the sign-in, then pick tenant, subscription and workspace.
3. In the **Microsoft Quantum** panel, expand the workspace, then **Providers**, and choose a target that accepts your program's input format and QIR target profile. Start with a simulator target.
4. Select the play icon next to the target, enter a job name and the number of shots, and press Enter.
5. Under **Jobs**, follow the status. A job moves through states such as Waiting and Executing to Succeeded, Failed or Cancelled.
6. Select the histogram icon to see the result distribution, or the text icon for raw results.

Hardware jobs wait in the target's queue, and hardware adds noise: the one-qubit program usually won't split exactly 50/50. If the simulator already matched, a small skew is more likely noise than a bug.

## What does a Q# job on real hardware cost?

Cost depends on the provider, target and pricing plan in your workspace. Providers set their own prices and can change them, so verify current pricing in your workspace before you submit. Some provider simulators are free, which makes a simulator target the safe first run. To size larger algorithms before they reach paid hardware, use the open-source resource estimator in the QDK Python package. To watch spending at subscription level, see [what Azure Cost Management does](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-cost-management/).

## Sources

- [Get started with the Quantum Development Kit (QDK)](https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk)
- [Introduction to the quantum programming language Q#](https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview)
- [Debug and test your quantum code](https://learn.microsoft.com/en-us/azure/quantum/testing-debugging)
- [How to submit jobs to Azure Quantum](https://learn.microsoft.com/en-us/azure/quantum/how-to-submit-jobs)
- [Submit jobs with the QDK extension for VS Code](https://learn.microsoft.com/en-us/azure/quantum/how-to-submit-jobs-vscode)
- [Update the QDK Python package](https://learn.microsoft.com/en-us/azure/quantum/install-update-qdk)
- [What is the resource estimator?](https://learn.microsoft.com/en-us/azure/quantum/intro-to-resource-estimation)
- [Pricing plans for Azure Quantum providers](https://learn.microsoft.com/en-us/azure/quantum/pricing)

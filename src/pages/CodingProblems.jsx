
import { useState } from "react";
import "./CodingProblems.css";
import Editor from "@monaco-editor/react";
import { loadPyodide } from "pyodide";
import { useAuth } from "../context/AuthContext";
import { awardCodingProblemXP } from "../services/userService";

const problems = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    description:
      "Given an array of numbers and a target, return the indices of the two numbers that add up to the target.",
    example:
      "Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]",
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { input: [[3, 2, 4], 6], expected: [1, 2] },
      { input: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: 2,
    title: "Reverse a String",
    difficulty: "Easy",
    description: "Write a function that reverses the given string.",
    example: 'Input: "hello"\nOutput: "olleh"',
    testCases: [
      { input: "hello", expected: "olleh" },
      { input: "code", expected: "edoc" },
      { input: "abc", expected: "cba" },
    ],
  },
  {
    id: 3,
    title: "Palindrome Number",
    difficulty: "Medium",
    description:
      "Given an integer, return true if it reads the same forward and backward.",
    example: "Input: 121\nOutput: true",
    testCases: [
      { input: 121, expected: true },
      { input: -121, expected: false },
      { input: 10, expected: false },
    ],
  },
];

const starterCode = {
  1: {
    python: `def two_sum(nums, target):
    # Write your solution here
    pass`,
    javascript: `function twoSum(nums, target) {
    // Write your solution here
}`,
  },

  2: {
    python: `def reverse_string(s):
    # Write your solution here
    pass`,
    javascript: `function reverseString(s) {
    // Write your solution here
}`,
  },

  3: {
    python: `def is_palindrome(x):
    # Write your solution here
    pass`,
    javascript: `function isPalindrome(x) {
    // Write your solution here
}`,
  },
};

const functionNames = {
  1: {
    python: "two_sum",
    javascript: "twoSum",
  },
  2: {
    python: "reverse_string",
    javascript: "reverseString",
  },
  3: {
    python: "is_palindrome",
    javascript: "isPalindrome",
  },
};

function compareResults(actual, expected) {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

function CodingProblems() {
  const { user } = useAuth();
  const [selectedProblem, setSelectedProblem] = useState(problems[0]);
  const [language, setLanguage] = useState("python");

  const [code, setCode] = useState(starterCode[1].python);

  const [output, setOutput] = useState(
    "No output yet. Run your code to see results."
  );

  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [pyodide, setPyodide] = useState(null);
  const [testResults, setTestResults] = useState([]);
  const [rewardMessage, setRewardMessage] = useState("");

  // Initialize Python runtime
  const initializePython = async () => {
    if (pyodide) {
      return pyodide;
    }

    setOutput("Loading Python runtime...");

    try {
      const runtime = await loadPyodide();
      setPyodide(runtime);
      return runtime;
    } catch (error) {
      setOutput("Could not load Python: " + error.message);
      return null;
    }
  };

  // Clear previous results
  const clearResults = () => {
    setTestResults([]);
    setRewardMessage("");
    setOutput("No output yet. Run your code to see results.");
  };

  // Run code and display output
  const runCode = async () => {
    setIsRunning(true);
    setOutput("Running code...");
    setTestResults([]);

    try {
      // JavaScript execution
      if (language === "javascript") {
        const logs = [];

        const customConsole = {
          log: (...args) => {
            logs.push(
              args
                .map((value) =>
                  typeof value === "object"
                    ? JSON.stringify(value)
                    : String(value)
                )
                .join(" ")
            );
          },
        };

        const execute = new Function(
          "console",
          `"use strict";\n${code}`
        );

        execute(customConsole);

        setOutput(
          logs.length > 0
            ? logs.join("\n")
            : "Code executed successfully. No output."
        );
      }

      // Python execution
      else if (language === "python") {
        const runtime = await initializePython();

        if (!runtime) return;

        runtime.runPython(`
import sys
import io
sys.stdout = io.StringIO()
        `);

        await runtime.runPythonAsync(code);

        const result = runtime.runPython(
          "sys.stdout.getvalue()"
        );

        setOutput(
          result.trim()
            ? result
            : "Code executed successfully. No output."
        );
      }
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  // Submit solution and check test cases
  const runTests = async () => {
    setIsSubmitting(true);
    setTestResults([]);
    setRewardMessage("");
    setOutput("Checking your solution...");

    let runtime = null;
    let solution = null;

    try {
      const results = [];

      const functionName =
        functionNames[selectedProblem.id][language];

      // JavaScript test execution
      if (language === "javascript") {
        const execute = new Function(
          `${code}\nreturn ${functionName};`
        );

        solution = execute();

        if (typeof solution !== "function") {
          throw new Error(
            `Please define the function ${functionName}.`
          );
        }

        for (const test of selectedProblem.testCases) {
          try {
            const args = Array.isArray(test.input)
              ? test.input
              : [test.input];

            const actual = solution(...args);

            results.push({
              input: JSON.stringify(test.input),
              expected: JSON.stringify(test.expected),
              actual: JSON.stringify(actual) ?? "undefined",
              passed: compareResults(actual, test.expected),
            });
          } catch (error) {
            results.push({
              input: JSON.stringify(test.input),
              expected: JSON.stringify(test.expected),
              actual: error.message,
              passed: false,
            });
          }
        }
      }

      // Python test execution
      else if (language === "python") {
        runtime = await initializePython();

        if (!runtime) return;

        await runtime.runPythonAsync(code);

        solution = runtime.globals.get(functionName);

        if (typeof solution !== "function") {
          throw new Error(
            `Please define the function ${functionName}.`
          );
        }

        for (const test of selectedProblem.testCases) {
          let pythonArgs = [];
          let actualProxy = null;

          try {
            const args = Array.isArray(test.input)
              ? test.input
              : [test.input];

            pythonArgs = args.map((arg) => runtime.toPy(arg));

            actualProxy = solution(...pythonArgs);

            const actual = actualProxy?.toJs
              ? actualProxy.toJs()
              : actualProxy;

            results.push({
              input: JSON.stringify(test.input),
              expected: JSON.stringify(test.expected),
              actual: JSON.stringify(actual) ?? "undefined",
              passed: compareResults(actual, test.expected),
            });
          } catch (error) {
            results.push({
              input: JSON.stringify(test.input),
              expected: JSON.stringify(test.expected),
              actual: error.message,
              passed: false,
            });
          } finally {
            pythonArgs.forEach((arg) => arg?.destroy?.());
            actualProxy?.destroy?.();
          }
        }
      }

      setTestResults(results);

      const passedCount = results.filter(
        (result) => result.passed
      ).length;

      const totalCount = results.length;

      if (passedCount === totalCount && totalCount > 0) {
        setOutput(`All tests passed! ${passedCount}/${totalCount}`);

        if (user?.uid) {
          try {
            const reward = await awardCodingProblemXP(
              user.uid,
              selectedProblem.id
            );

            setRewardMessage(
              reward.awarded
                ? `🎉 Accepted! You earned ${reward.earnedXP} XP. Total XP: ${reward.totalXP}.`
                : "✓ Correct solution! You have already received XP for this problem."
            );
          } catch (rewardError) {
            console.error("Unable to save coding XP:", rewardError);
            setRewardMessage(
              "Your solution passed, but the XP reward could not be saved. Please check your connection and try again."
            );
          }
        }
      } else {
        setOutput(
          `${passedCount}/${totalCount} test cases passed. Keep trying!`
        );
      }
    } catch (error) {
      setOutput(`Submission Error: ${error.message}`);
      setTestResults([]);
    } finally {
      solution?.destroy?.();
      setIsSubmitting(false);
    }
  };

  // Change problem
  const handleProblemChange = (problem) => {
    setSelectedProblem(problem);
    setCode(starterCode[problem.id][language]);
    clearResults();
  };

  // Change language
  const handleLanguageChange = (selectedLanguage) => {
    setLanguage(selectedLanguage);
    setCode(starterCode[selectedProblem.id][selectedLanguage]);
    clearResults();
  };

  const passedCount = testResults.filter(
    (result) => result.passed
  ).length;

  return (
    <div className="coding-problems-page">
      <h1>Coding Problems</h1>

      <p className="coding-subtitle">
        Solve programming problems and improve your coding skills!
      </p>

      <div className="problems-layout">

        {/* Problem List */}
        <div className="problems-list">
          <h2>Problems</h2>

          {problems.map((problem) => (
            <button
              className={`problem-card ${
                selectedProblem.id === problem.id ? "active" : ""
              }`}
              key={problem.id}
              onClick={() => handleProblemChange(problem)}
            >
              <h3>{problem.title}</h3>
              <span>{problem.difficulty}</span>
            </button>
          ))}
        </div>

        {/* Problem Details */}
        <div className="problem-details">
          <span className="problem-difficulty">
            {selectedProblem.difficulty}
          </span>

          <h2>{selectedProblem.title}</h2>

          <h3>Problem Description</h3>
          <p>{selectedProblem.description}</p>

          <h3>Example</h3>
          <pre>{selectedProblem.example}</pre>

          <h3>Test Cases</h3>
          <p>
            Your solution will be checked against{" "}
            {selectedProblem.testCases.length} test cases.
          </p>

          {/* Editor Header */}
          <div className="editor-header">
            <h3>Code Editor</h3>

            <select
              value={language}
              onChange={(e) =>
                handleLanguageChange(e.target.value)
              }
            >
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
            </select>
          </div>

          {/* Monaco Editor */}
          <div className="code-editor-container">
            <Editor
              height="350px"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={(value) => {
                setCode(value || "");
                setTestResults([]);
              }}
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                automaticLayout: true,
                scrollBeyondLastLine: false,
                wordWrap: "on",
              }}
            />
          </div>

          {/* Action Buttons */}
          <div className="editor-actions">
            <button
              className="run-code-btn"
              onClick={runCode}
              disabled={isRunning || isSubmitting}
            >
              {isRunning ? "Running..." : "▶ Run Code"}
            </button>

            <button
              className="submit-code-btn"
              onClick={runTests}
              disabled={isRunning || isSubmitting}
            >
              {isSubmitting ? "Checking..." : "✓ Submit Solution"}
            </button>
          </div>

          {/* Output Console */}
          <div className="output-container">
            <h3>Output</h3>
            <pre>{output}</pre>
          </div>

          {rewardMessage && (
            <div className="output-container" style={{ borderColor: "#8b5cf6" }}>
              <h3>XP Reward</h3>
              <p style={{ color: "#c4b5fd" }}>{rewardMessage}</p>
            </div>
          )}

          {/* Test Results */}
          {testResults.length > 0 && (
            <div className="test-results-container">
              <div className="test-results-header">
                <h3>Submission Results</h3>

                <span className="test-score">
                  {passedCount}/{testResults.length} Passed
                </span>
              </div>

              {testResults.map((result, index) => (
                <div
                  className={`test-result ${
                    result.passed ? "passed" : "failed"
                  }`}
                  key={index}
                >
                  <div className="test-result-title">
                    <strong>Test Case {index + 1}</strong>

                    <span>
                      {result.passed ? "✓ Passed" : "✗ Failed"}
                    </span>
                  </div>

                  <p>
                    <strong>Input:</strong> {result.input}
                  </p>

                  <p>
                    <strong>Expected:</strong> {result.expected}
                  </p>

                  <p>
                    <strong>Your Output:</strong> {result.actual}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CodingProblems;

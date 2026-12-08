"use client";

import { MAX_LENGTH } from "@/lib/answers";
import { MathText } from "./MathText";
import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { submitAnswer, type AnswerResult } from "@/lib/actions/submit-answer";

type ProblemData = {
  id: string;
  type: "multiple_choice" | "student_response";
  prompt: string;
  choices: { id: string; body: string }[];
};

const letters = ["A", "B", "C", "D", "E"];

export function ProblemForm({ problem }: { problem: ProblemData }) {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [state, formAction, pending] = useActionState<AnswerResult, FormData>(
    submitAnswer,
    { status: "idle" },
  );

  const graded = state.status === "correct" || state.status === "incorrect";

  const canSubmit =
    problem.type === "multiple_choice"
      ? selected !== null
      : answer.trim() !== "";
  function handleAction(formData: FormData) {
    formData.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
    formAction(formData);
  }
  return (
    <form action={handleAction}>
      <input type="hidden" name="problemId" value={problem.id} />

      <div className="leading-8 [&_p]:mb-4">
        <MathText>{problem.prompt}</MathText>
      </div>

      {problem.type === "multiple_choice" ? (
        <fieldset disabled={graded}>
          {problem.choices.map((choice, index) => (
            <label
              key={choice.id}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 mt-4 transition hover:bg-muted focus-within:bg-amber-100
  focus-within:outline-none focus-within:ring-offset-0 border-b-3 border-black  ${
    graded
      ? state.status === "correct"
        ? selected === choice.id
          ? "bg-green-100"
          : ""
        : selected === choice.id
          ? "bg-red-100"
          : ""
      : "hover:bg-muted focus-within:bg-amber-100"
  }
                selected === choice.id ? "border-primary" : ""
              }`}
            >
              <input
                type="radio"
                name="choice"
                value={choice.id}
                checked={selected === choice.id}
                onChange={() => setSelected(choice.id)}
                className="sr-only"
              />
              <span className="font-semibold px-2">{letters[index]}</span>
              <MathText inline>{choice.body}</MathText>
            </label>
          ))}
        </fieldset>
      ) : (
        <div className="mt-5">
          <input
            type="text"
            id="answer"
            name="answer"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            maxLength={MAX_LENGTH + 1}
            disabled={graded}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="w-40 border p-3 rounded-lg"
          />
        </div>
      )}

      {state.status === "invalid" && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div>
        {graded ? (
          <div>
            <p className="font-semibold text-xl pt-5">
              {state.status === "correct" ? "Correct!" : "Not quite."}
            </p>
            {state.solutions.map((solution, index) => (
              <div key={index} className="py-5">
                <p className="text-base mb-2">Solution</p>
                <MathText>{solution}</MathText>
              </div>
            ))}
            <div className="flex justify-end">
              <Button type="button" onClick={() => router.refresh()}>
                Next problem
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={!canSubmit || pending}
              className="mt-5 p-4"
            >
              {pending ? "Checking..." : "Submit"}
            </Button>
          </div>
        )}
      </div>
    </form>
  );
}

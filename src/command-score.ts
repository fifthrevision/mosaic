// Copied from cmdk's command-score (cmdk 1.1.1, its `defaultFilter` without
// keywords) so `rankBySearch` keeps cmdk's result order.
//
// MIT License
//
// Copyright (c) 2022 Paco Coursey
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

const SCORE_CONTINUE_MATCH = 1;
const SCORE_SPACE_WORD_JUMP = 0.9;
const SCORE_NON_SPACE_WORD_JUMP = 0.8;
const SCORE_CHARACTER_JUMP = 0.17;
const SCORE_TRANSPOSITION = 0.1;
const PENALTY_SKIPPED = 0.999;
const PENALTY_CASE_MISMATCH = 0.9999;
const PENALTY_NOT_COMPLETE = 0.99;

const IS_GAP_REGEXP = /[\\/_+.#"@[({&]/;
const COUNT_GAPS_REGEXP = /[\\/_+.#"@[({&]/g;
const IS_SPACE_REGEXP = /[\s-]/;
const COUNT_SPACE_REGEXP = /[\s-]/g;

function commandScoreInner(
  text: string,
  abbreviation: string,
  lowerText: string,
  lowerAbbreviation: string,
  textIndex: number,
  abbreviationIndex: number,
  memo: Record<string, number>,
): number {
  if (abbreviationIndex === abbreviation.length) {
    return textIndex === text.length
      ? SCORE_CONTINUE_MATCH
      : PENALTY_NOT_COMPLETE;
  }

  const memoKey = `${textIndex},${abbreviationIndex}`;
  if (memo[memoKey] !== undefined) return memo[memoKey];

  const abbreviationChar = lowerAbbreviation.charAt(abbreviationIndex);
  let index = lowerText.indexOf(abbreviationChar, textIndex);
  let highScore = 0;

  while (index >= 0) {
    let score = commandScoreInner(
      text,
      abbreviation,
      lowerText,
      lowerAbbreviation,
      index + 1,
      abbreviationIndex + 1,
      memo,
    );
    if (score > highScore) {
      if (index === textIndex) {
        score *= SCORE_CONTINUE_MATCH;
      } else if (IS_GAP_REGEXP.test(text.charAt(index - 1))) {
        score *= SCORE_NON_SPACE_WORD_JUMP;
        const wordBreaks = text
          .slice(textIndex, index - 1)
          .match(COUNT_GAPS_REGEXP);
        if (wordBreaks && textIndex > 0) {
          score *= Math.pow(PENALTY_SKIPPED, wordBreaks.length);
        }
      } else if (IS_SPACE_REGEXP.test(text.charAt(index - 1))) {
        score *= SCORE_SPACE_WORD_JUMP;
        const spaceBreaks = text
          .slice(textIndex, index - 1)
          .match(COUNT_SPACE_REGEXP);
        if (spaceBreaks && textIndex > 0) {
          score *= Math.pow(PENALTY_SKIPPED, spaceBreaks.length);
        }
      } else {
        score *= SCORE_CHARACTER_JUMP;
        if (textIndex > 0) {
          score *= Math.pow(PENALTY_SKIPPED, index - textIndex);
        }
      }

      if (text.charAt(index) !== abbreviation.charAt(abbreviationIndex)) {
        score *= PENALTY_CASE_MISMATCH;
      }
    }

    if (
      (score < SCORE_TRANSPOSITION &&
        lowerText.charAt(index - 1) ===
          lowerAbbreviation.charAt(abbreviationIndex + 1)) ||
      (lowerAbbreviation.charAt(abbreviationIndex + 1) ===
        lowerAbbreviation.charAt(abbreviationIndex) &&
        lowerText.charAt(index - 1) !==
          lowerAbbreviation.charAt(abbreviationIndex))
    ) {
      const transposedScore = commandScoreInner(
        text,
        abbreviation,
        lowerText,
        lowerAbbreviation,
        index + 1,
        abbreviationIndex + 2,
        memo,
      );
      if (transposedScore * SCORE_TRANSPOSITION > score) {
        score = transposedScore * SCORE_TRANSPOSITION;
      }
    }

    if (score > highScore) highScore = score;

    index = lowerText.indexOf(abbreviationChar, index + 1);
  }

  memo[memoKey] = highScore;
  return highScore;
}

function formatInput(text: string) {
  return text.toLowerCase().replace(COUNT_SPACE_REGEXP, " ");
}

export function commandScore(text: string, abbreviation: string): number {
  return commandScoreInner(
    text,
    abbreviation,
    formatInput(text),
    formatInput(abbreviation),
    0,
    0,
    {},
  );
}

# Tingkatan 2 Wave 3 verification

28/Nov/2026

BM and BI add 220 practice questions, 55 diagnostic questions across 11 nodes, 45 objective mock questions and 25 parent-marked items. Full-score tests cover BM K1 (60 marks), BM K2 (40), BI Reading (40) and BI Writing (40).

Astra completed the passage-set contract in one high-effort pass. In the medium-effort blind solve it answered all 345 questions and matched 318 of 320 automatically marked keys. The other 25 questions use parent marking guides.

The two disagreements concerned the BI time connector and the sequence of sentences in a report. Both prompts were revised to make the intended relationship explicit. The revisions passed local checks and received no further blind solve.

## Curriculum follow-up, 28/Nov/2026 (local working tree)

**BM and BI textbook fidelity remains open.** The private source archive and the original textbook download folder contain Darjah 6 language books and Tingkatan 2 PSV and PJPK books. Neither location contained a Tingkatan 2 BM textbook or the English pupil's book (Pulse 2). The shipped Wave 3 record documents an independent answer check and software tests. It contains no page-level textbook review. The curriculum unit labels and generated pool references are app topic names, so they cannot be used as textbook page citations.

The [BM review](syllabus-audit/t2-bm-review.md) and [BI review](syllabus-audit/t2-bi-review.md) map the assessed skills to mirrored BPK curriculum documents. To close the textbook check, identify the editions used by the school, retain readable private copies, map each skill and assessment item to a unit/section or to an explicitly non-textbook DSKP standard, and record mismatches and uncovered skills. Check the pupil's assigned KOMSAS text separately. This would establish content coverage; a blind solve checks answerability.

Compared with ecb75dd, changes affect 21 BM and 46 BI practice slots, seven BM and twelve BI diagnostic slots, and 45 existing BI chapter-quiz slots. All 45 objective and 25 parent-marked mock slots were reviewed and retained. Comparison preserved all 480 item IDs or positional slots across these routes, all 22 skill IDs, and all 11 diagnostic nodes, prerequisites and question key positions. Old attempts retain their original evidence; a saved score earned on an earlier question does not establish mastery of its replacement.

The rebuild and both diagnostic validators passed. Mock generation, full-score marking and parent lookup passed for the four papers, along with the structured, blueprint, variant, diagnostic runner/report, weakness, task and worker checks. The general question verifier now loads the same language fallback pools as the student app. It checked 1,858 sets and 9,290 question instances with zero errors. Independent blind checks matched 126/126 early revised slots and 31/31 distinct additional or revised prompts. Three final BI wordings were checked separately with all three answers matching.

## Textbook source update, 09/Dec/2026

The school's exact editions still need confirmation. The private library now
contains the local Buku Teks Digital Bahasa Melayu Tingkatan 2 PDF and the
Pulse 2 Form 2 excerpt, with 47 verified text files. The two PDFs and
text copies were checked by SHA-256 against the local download sources.
Pulse 2 Units 6-9 cover printed pp. 62-103 (PDF pp. 2-43). The separate
assigned KOMSAS text is still missing.

### Skill-level source map

Printed pages are listed first. BM numbered pages use PDF +12. Pulse 2
uses PDF page = printed page minus 60. These are candidate source pages
for the app skills. An item with an original passage or scenario needs
its own evidence. Page citations do not verify every answer key.

| App skill IDs | Candidate evidence |
| --- | --- |
| BM morfologi_s1, morfologi_s2 | Kata nama and kata adjektif p. 20 (PDF 32), kata kerja p. 14 (PDF 26), imbuhan pp. 25, 72, 78 (PDF 37, 84, 90). |
| BM sintaksis_s1 | The copy includes phrase examples on pp. 58, 232 (PDF 70, 244). Keep the app's four predicate patterns as DSKP-aligned until a page teaching all four is confirmed. |
| BM sintaksis_s2 | The answer section illustrates ayat penyata, seruan, tanya and perintah on p. 236 (PDF 248), keyed to the p. 148 activity (PDF 160). |
| BM peribahasa_s1, peribahasa_s2 | Classroom material on pp. 48, 82-83 (PDF 60, 94-95). Locate each item-specific expression before claiming the book teaches it. |
| BM komsas_s1, komsas_s2 | Theme and lessons appear in the literary activities on pp. 57-58 (PDF 69-70). The assigned novel or anthology title remains unconfirmed. |
| BM pemahaman_s1, pemahaman_s2 | Main and supporting ideas p. 48 (PDF 60), ringkasan p. 56 (PDF 68), and the index entry for tersurat pp. 144 and 187 (PDF 156 and 199). |
| BI grammar_tenses_s1 | Unit 6 future forms pp. 64, 67 (PDF 4, 7), present perfect pp. 76, 79 and 86, present perfect versus past simple p. 89, tense review pp. 99, 103 (PDF 16, 19, 26, 29, 39, 43). |
| BI grammar_tenses_s2 | Unit 9 modal examples p. 96 (PDF 36); quantifier coverage stays DSKP-aligned until a teaching page in Units 6-9 is confirmed. |
| BI reported_passive_s1, reported_passive_s2 | Indirect questions and simple passive remain DSKP-aligned. No explicit teaching section was located in the Units 6-9 excerpt. |
| BI vocab_phrasal_s1, vocab_phrasal_s2 | Reading and vocabulary examples pp. 63, 75, 85, 95 (PDF 3, 15, 25, 35), plus study strategy p. 83 (PDF 23). Original app sentences need their own context check. |
| BI error_editing_s1, error_editing_s2 | Tense review p. 99 (PDF 39) offers verb-form examples. Grammar editing and completion remain DSKP-aligned skills; the textbook pages do not establish the banks' specific keys. |
| BI reading_s1, reading_s2 | Reading tasks pp. 63, 75, 85, 95 (PDF 3, 15, 25, 35) provide examples for checking detail and inference. |
| BI writing_s1, writing_s2 | Unit writing models and tasks on pp. 70, 82, 92, 102 (PDF 10, 22, 32, 42), including a thank-you message, blog, email and advice reply. |

This updates the earlier source-availability finding. It does not close
item-level verification or the school-edition and assigned KOMSAS checks.

## Item source review, 09/Dec/2026

The [item source ledger](syllabus-audit/t2-language-item-source-review.md)
records evidence and answer keys for 120 changed BM and BI records across
the practice, diagnostic and chapter routes. It records two clarified BI
vocabulary prompts and the remaining school-edition and KOMSAS gaps. An
independent blind recheck matched both revised BI answers.

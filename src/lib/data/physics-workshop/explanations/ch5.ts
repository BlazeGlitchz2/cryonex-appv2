import type { ChapterDeepExplanations } from './types';

export const CH5_EXPLANATIONS: ChapterDeepExplanations = {
  chapterNumber: 5,
  mcqs: {
    1: {
      inPlainEnglish:
        'The graph compares four materials (A, B, C, and D) being pulled by loads. It asks which material is the hardest to stretch — in physics, the stiffest material with the largest spring constant k.',
      conceptFromZero:
        'Hooke’s law says that inside the straight-line region, Force = spring constant × extension (F = k × x), so k = F ÷ x. On a graph with Load (F) going up the vertical y-axis and Extension (x) going across the horizontal x-axis, the steepness (gradient) equals rise ÷ run = F ÷ x = k. A stiffer spring needs a much bigger pulling force just to stretch by 1 cm, so its line shoots upwards more steeply.',
      steps: [
        'Check both axes first: Load (F) is on the vertical y-axis, and Extension (x) is on the horizontal x-axis.',
        'Recall that gradient = vertical change ÷ horizontal change = Load ÷ Extension = k.',
        'Pick any single extension on the horizontal axis (imagine moving a small distance to the right) and trace straight up to hit all four lines.',
        'Line A is the highest at that extension, meaning material A needs the biggest force to achieve the same stretch — so A has the steepest gradient and the largest k.',
      ],
      whyRightAndWrong:
        'A is right because line A is the steepest on a Load–Extension graph, so it has the largest F ÷ x ratio (largest spring constant k) and is the stiffest. B, C, and D have progressively gentler slopes, meaning they stretch more easily with less force — D is the flattest line and therefore the least stiff (smallest k).',
    },
    2: {
      inPlainEnglish:
        'An empty spring is 8 cm long, and hanging a 20 N weight stretches it to a total length of 18 cm. The question asks for its new TOTAL length (not just the extra stretch!) when you hang 30 N on it instead.',
      conceptFromZero:
        'Hooke’s law (F = k × x) applies ONLY to the extension x (the extra stretch), NEVER to the total length of the spring. The spring already had 8 cm of length when zero force was pulling on it, and that original 8 cm does not grow when you change the load — only the extension scales up in proportion to the force.',
      steps: [
        'Find the extension produced by the 20 N force: x = loaded length − original length = 18 − 8 = 10 cm.',
        'Find the spring constant k: k = F ÷ x = 20 ÷ 10 = 2.0 N/cm (every 2.0 N of load stretches this spring by 1 cm).',
        'Calculate the new extension when the force is 30 N: x = F ÷ k = 30 ÷ 2.0 = 15 cm. (Quick check: 30 N is 1.5 times bigger than 20 N, so the extension is 1.5 × 10 = 15 cm.)',
        'Add the original unstretched length back on to get the total length: L = L₀ + x = 8 + 15 = 23 cm.',
      ],
      whyRightAndWrong:
        'A (23) is right because 8 cm original length + 15 cm extension = 23 cm. C (27) is the #1 exam trap: it scales the TOTAL length by 1.5 (18 × 1.5 = 27), wrongly stretching the original 8 cm too. D (28) wrongly adds another full 10 cm for the extra 10 N load (when +20 N added 10 cm, so +10 N only adds 5 cm). B (26) comes from mixing up the numbers and adding 18 + 8 = 26.',
    },
    3: {
      inPlainEnglish:
        'A student measures a spring before hanging a weight on it and again after hanging the weight. The question simply asks for the correct formula to find the extension.',
      conceptFromZero:
        'Extension means strictly the EXTRA length added to the spring because of the weight pulling on it. Since the loaded spring is longer than the unloaded spring, you always start with the bigger number (loaded length) and subtract the starting length (original length): x = L − L₀.',
      steps: [
        'Identify the starting length before any weight is hung: this is the original unstretched length L₀.',
        'Identify the new longer length with the weight hanging: this is the loaded length L.',
        'To find only how much extra length the weight added, subtract the starting length from the new length: extension = loaded length − original length.',
      ],
      whyRightAndWrong:
        'B (loaded length − original length) is right because it gives the positive extra stretch produced by the load. A adds the two lengths together, giving a number bigger than the whole spring. C subtracts the bigger loaded length from the smaller original length, which gives a negative number. D divides the lengths, giving a ratio with no length unit instead of a stretch in cm or m.',
    },
    4: {
      inPlainEnglish:
        'You are shown a Load–Extension graph that climbs in a straight line from (0, 0) through A up to B, then starts bending to the right through C and D. It asks you to pinpoint the exact letter where the limit of proportionality happens.',
      conceptFromZero:
        'When a spring obeys Hooke’s law, load and extension are directly proportional, which produces a dead-straight line starting from (0, 0). If you keep adding heavier weights, the metal eventually starts giving way more easily and the line bends away from straight. The exact point where the straight section ends and the curve begins is called the limit of proportionality.',
      steps: [
        'Start at the origin (0, 0) and follow the graph upwards with your eye.',
        'Notice that from 0 through A all the way to B, the line stays completely straight — Hooke’s law still holds here.',
        'Right at point B, the graph stops being straight and begins curving towards the right (through C and D).',
        'Therefore, point B is the exact point where proportionality ends — the limit of proportionality.',
      ],
      whyRightAndWrong:
        'B is right because point B is the exact transition where the straight line from the origin ends and curving starts. A is wrong because it sits in the middle of the straight line, well before Hooke’s law breaks down. C and D are wrong because the graph is already curving there, meaning the spring passed its limit of proportionality earlier at B.',
    },
    5: {
      inPlainEnglish:
        'A spring starts at 12.0 cm and stretches to 16.0 cm when an 8.0 N weight hangs from it. You need to calculate its spring constant k — and pay close attention to the required unit: N/m, NOT N/cm!',
      conceptFromZero:
        'The spring constant k = F ÷ x tells you how many newtons of force are needed to stretch a spring by 1 full metre (when measured in N/m). Two rules always apply: first, use ONLY the extension x = L − L₀ (never the total length); second, convert centimetres into metres by dividing by 100 before dividing F ÷ x.',
      steps: [
        'Calculate the extension in cm: x = 16.0 − 12.0 = 4.0 cm.',
        'Convert the extension from centimetres to metres: x = 4.0 ÷ 100 = 0.040 m.',
        'Use Hooke’s law rearranged for k: k = F ÷ x = 8.0 ÷ 0.040.',
        'Compute 8.0 ÷ 0.040 = 800 ÷ 4 = 200 N/m. (Cross-check: in N/cm it is 8.0 ÷ 4.0 = 2.0 N/cm, and stretching 100 cm takes 100× the force, so 2.0 × 100 = 200 N/m.)',
      ],
      whyRightAndWrong:
        'C (200 N/m) is right because 8.0 N ÷ 0.040 m = 200 N/m. A (2.0 N/m) is a unit trap: 8.0 ÷ 4.0 = 2.0 is in N/cm, not N/m. B (50 N/m) forgot to subtract the original length and divided 8.0 N by the total length 0.16 m (8.0 ÷ 0.16 = 50). D (67 N/m) wrongly divided 8.0 N by the original unstretched length 0.12 m (8.0 ÷ 0.12 = 66.7).',
    },
    6: {
      inPlainEnglish:
        'A 500 g mass hangs from a spring whose stiffness is 49 N/m. The question asks how far the spring stretches (in cm), hiding a classic two-step unit conversion trap.',
      conceptFromZero:
        'Hooke’s law (F = k × x) needs a FORCE in newtons (N), NOT a mass in grams! Gravity pulls on a mass to create its weight: W = m × g, where mass m MUST be in kilograms (kg). Once you have the weight in newtons and divide by k (in N/m), your answer comes out in metres — which you then convert to centimetres to match the answer choices.',
      steps: [
        'Convert the mass from grams to kilograms by dividing by 1000: m = 500 ÷ 1000 = 0.50 kg.',
        'Calculate the downward pulling force (weight): F = W = m × g = 0.50 × 9.8 = 4.9 N.',
        'Rearrange F = k × x to solve for extension: x = F ÷ k = 4.9 ÷ 49 = 0.10 m.',
        'Convert metres to centimetres by multiplying by 100: 0.10 × 100 = 10 cm.',
      ],
      whyRightAndWrong:
        'B (10 cm) is right because 0.50 kg weighs 4.9 N, and 4.9 ÷ 49 = 0.10 m = 10 cm. A (1.0 cm) and C (100 cm) both come from slipping a decimal place by a factor of 10 when converting grams to kg or metres to cm. D (24 cm) comes from multiplying 0.50 × 49 ≈ 24.5 instead of finding weight and dividing F ÷ k.',
    },
    7: {
      inPlainEnglish:
        'A copper wire is stretched with a heavy weight, and after taking the weight completely off, the wire stays 2.0 cm longer than it was before. Which physics term describes this?',
      conceptFromZero:
        'Deformation comes in two kinds. Elastic deformation is temporary — like a rubber band, the object springs right back to its exact original length when you let go. Plastic (permanent) deformation happens when you pull past the elastic limit: the atoms inside the metal slip into new positions, so the object stays permanently stretched even with zero force on it.',
      steps: [
        'Check what happens AFTER the load is completely removed: the wire does NOT return to its original length.',
        'Notice it remains 2.0 cm longer with zero load — that change is permanent.',
        'Match "permanent change in length after unloading" to the physics term: plastic (permanent) deformation.',
      ],
      whyRightAndWrong:
        'D is right because failing to return to its original length after unloading is the exact definition of permanent (plastic) deformation. A is wrong because purely elastic deformation means returning completely to the original length. B is wrong because an infinite spring constant would mean the wire could not stretch at all. C is wrong because obeying Hooke’s law throughout stays within the elastic region, so no permanent stretch would be left behind.',
    },
    8: {
      inPlainEnglish:
        'Careful! A student plots Extension on the VERTICAL y-axis and Load on the HORIZONTAL x-axis (swapped from the usual way). Line P is steeper than line Q, and the question asks which spring is stiffer.',
      conceptFromZero:
        'Never blindly memorize "steeper = stiffer" — always check what is written on each axis! Because Extension (x) is on the y-axis and Load (F) is on the x-axis here, gradient = rise ÷ run = x ÷ F = 1 ÷ k. That means the steeper line gets MORE stretch from the exact same load, which makes it easier to stretch (softer, smaller k).',
      steps: [
        'Read the axis labels carefully: vertical y-axis = Extension (x), horizontal x-axis = Load (F).',
        'Pick any single Load value on the horizontal axis (say 10 N) and move straight up until you hit both lines.',
        'Because line P is steeper, line P sits HIGHER than line Q at that same 10 N load.',
        'A higher y-value here means a LARGER extension for the same force — so Spring P stretches more easily than Spring Q, meaning Spring P is less stiff and has a smaller spring constant k.',
      ],
      whyRightAndWrong:
        'B is right because on an Extension (y) vs Load (x) graph, a steeper line means more stretch per newton, so Spring P is less stiff (smaller k) than Spring Q. A is the classic swapped-axes trap — it only holds when Load is on the y-axis. C is wrong because an extension–load graph starts both springs at (0, 0) and gives zero information about their original lengths. D is wrong because different gradients mean different values of 1 ÷ k, so their spring constants cannot be equal.',
    },
    9: {
      inPlainEnglish:
        'In a lab practical with a spring hanging next to a vertical metre ruler, the question asks for the best technique to avoid parallax error when reading the length.',
      conceptFromZero:
        'Parallax error happens when your eye looks at a ruler from an angle (too high or too low) while there is a small gap between the spring and the ruler marks — the pointer lines up with the wrong millimetre mark, just like reading a car speedometer from the passenger seat. To eliminate parallax error, you put a thin horizontal pointer right next to the scale and move your eyes level with it so you look straight across at 90° (perpendicularly).',
      steps: [
        'Recall the two causes of parallax error: looking at an angle, and having a gap between the object and the ruler markings.',
        'Fix the gap by attaching a horizontal pointer pin to the bottom of the spring so its tip sits close to the ruler scale.',
        'Fix the viewing angle by bending down or adjusting your height so your eye is directly level with the pointer, looking perpendicularly at the ruler.',
        'Match those exact steps to option C.',
      ],
      whyRightAndWrong:
        'C is right because a horizontal pointer pin closes the gap to the scale and viewing perpendicularly at eye level removes viewing-angle shift. A is wrong because looking downwards from above directly CAUSES parallax error. B is wrong because using a shorter spring does not fix your viewing angle. D is wrong because reading a bouncing spring causes huge random measurement error — you should always wait until it is completely still.',
    },
    10: {
      inPlainEnglish:
        'A spring stays safely within its limit of proportionality, and you make the hanging weight 3 times heavier. The question asks what happens to both the extension and the spring constant k.',
      conceptFromZero:
        'Within the limit of proportionality, F = k × x. The spring constant k is a fixed physical property built into that specific spring (decided by its metal, wire thickness, and coils) — hanging extra weight does NOT change the spring itself, so k stays constant. Because x = F ÷ k and k never changes, multiplying the force F by 3 multiplies the extension x by 3.',
      steps: [
        'Notice the key clue: the spring stays "within its limit of proportionality", so Hooke’s law (F = k × x) applies.',
        'Check the spring constant k: as long as you do not damage the spring, k is a constant number for that spring — so k stays the same.',
        'Check the extension x = F ÷ k: replace F with 3 × F while keeping k unchanged, and x becomes (3 × F) ÷ k = 3 × (F ÷ k), so the extension triples.',
        'Match "triples" for extension and "stays the same" for k to row B.',
      ],
      whyRightAndWrong:
        'B is right because extension is directly proportional to load (3× load → 3× extension) while k is a constant property of the spring. A is wrong because if both x and k tripled, the force F = k × x would have to be 3 × 3 = 9 times larger! C gets the two columns backwards — tripling the weight clearly stretches the spring more, not less. D confuses direct proportionality (×3) with squaring (3² = ×9).',
    },
  },
  structuredParts: {
    '1:(a)': {
      inPlainEnglish:
        'Fill in the six blank spaces in the "Extension x / cm" row of the table using the total length measurements directly above them.',
      conceptFromZero:
        'A spring already has a starting length when no weight is hanging on it (at Load = 0.0 N). That starting length is called the original unstretched length L₀. To get the extension for EVERY single load in the table, you always subtract that same starting length L₀ from the total length: x = L − L₀.',
      steps: [
        'Read the original unstretched length from the Load = 0.0 N column: L₀ = 10.0 cm (notice the table already shows 10.0 − 10.0 = 0.0 cm there).',
        'At 2.0 N: x = 12.5 − 10.0 = 2.5 cm.',
        'At 4.0 N: x = 15.0 − 10.0 = 5.0 cm. At 6.0 N: x = 17.5 − 10.0 = 7.5 cm.',
        'At 8.0 N: x = 20.0 − 10.0 = 10.0 cm. At 10.0 N: x = 23.2 − 10.0 = 13.2 cm. At 12.0 N: x = 27.5 − 10.0 = 17.5 cm.',
      ],
      watchOut:
        'Do NOT subtract the previous column’s length instead of 10.0 cm! Subtracting each length from the one before gives you the step size (2.5, 2.5, 2.5…), NOT the total extension from zero load. Always subtract L₀ = 10.0 cm every single time, and keep 1 decimal place to match the table.',
    },
    '1:(b)': {
      inPlainEnglish:
        'Look at the numbers in your completed table and tell the examiner between which two loads the spring stopped obeying Hooke’s law — and prove it using the table numbers.',
      conceptFromZero:
        'When a spring obeys Hooke’s law, equal steps of extra load MUST produce equal steps of extra extension. As soon as the spring passes its limit of proportionality, the metal stretches more easily, so the next identical step of load causes a noticeably BIGGER jump in extension.',
      steps: [
        'Check how much the extension grows for each +2.0 N step of load: from 0.0 to 2.0 N it grows by 2.5 − 0.0 = +2.5 cm.',
        'Keep checking the next steps: 2.0 → 4.0 N adds 5.0 − 2.5 = +2.5 cm; 4.0 → 6.0 N adds 7.5 − 5.0 = +2.5 cm; 6.0 → 8.0 N adds 10.0 − 7.5 = +2.5 cm.',
        'Now check 8.0 → 10.0 N: the extension jumps by 13.2 − 10.0 = +3.2 cm (and from 10.0 → 12.0 N it jumps by 17.5 − 13.2 = +4.3 cm).',
        'Write your full conclusion: the limit of proportionality is exceeded between 8.0 N and 10.0 N (above 8.0 N), because up to 8.0 N every +2.0 N adds exactly +2.5 cm, whereas from 8.0 N to 10.0 N it increases by +3.2 cm instead.',
      ],
      watchOut:
        'Do not just say "at 10.0 N" without explaining why! Because the student only measured every 2.0 N, the spring could have passed its limit anywhere between 8.0 N and 10.0 N (such as 8.5 N or 9.0 N). Always state the range "between 8.0 N and 10.0 N" and quote the exact step numbers (+2.5 cm vs +3.2 cm).',
    },
    '1:(c)': {
      inPlainEnglish:
        'Calculate the stiffness (spring constant k) of this spring twice: first in N/cm, and then converted into standard SI units of N/m.',
      conceptFromZero:
        'Hooke’s law (F = k × x) gives k = F ÷ x, which is ONLY valid inside the straight proportional range (up to 8.0 N here). To switch from N/cm to N/m, think logically: 1 metre is 100 centimetres, so stretching the spring by 1 full metre would require 100 times as much force as stretching it by 1 centimetre — meaning 1 N/cm = 100 N/m.',
      steps: [
        'Write the formula first to lock in the method mark: k = F ÷ x.',
        'Choose any clean pair of values inside the proportional range (0.0 N to 8.0 N), such as F = 8.0 N and x = 10.0 cm.',
        'Calculate k in N/cm: k = 8.0 ÷ 10.0 = 0.80 N/cm. (Check with another point: 2.0 ÷ 2.5 = 0.80 N/cm — identical!)',
        'Convert the extension to metres: x = 10.0 cm = 10.0 ÷ 100 = 0.100 m, then divide: k = 8.0 ÷ 0.100 = 80 N/m. (Equivalently, 0.80 N/cm × 100 = 80 N/m.)',
      ],
      watchOut:
        'Two classic traps here: (1) Never pick F = 10.0 N or 12.0 N from the table, because the spring already broke Hooke’s law past 8.0 N! (2) Never divide by 100 to convert N/cm into N/m — multiplying by 100 is correct because stretching 100 cm (1 m) takes 100× more force than stretching 1 cm.',
    },
    '1:(d)': {
      inPlainEnglish:
        'Predict the spring’s TOTAL length when a 7.0 N weight hangs from it — a value that sits between 6.0 N and 8.0 N in the table.',
      conceptFromZero:
        'Because 7.0 N is less than 8.0 N, the spring is still inside its proportional range, so Hooke’s law (x = F ÷ k) works accurately. Remember that F ÷ k only gives you the EXTENSION (extra stretch), so you must add the original unstretched length L₀ back on at the end to find the total length.',
      steps: [
        'Confirm that 7.0 N is inside the proportional range (below 8.0 N), so k = 0.80 N/cm applies.',
        'Calculate the extension at 7.0 N: x = F ÷ k = 7.0 ÷ 0.80 = 8.75 cm.',
        'Add the original unstretched length (L₀ = 10.0 cm) to find the total length: L = 10.0 + 8.75 = 18.75 cm.',
        'Write 18.75 cm (or round to 3 significant figures as 18.8 cm — check that it sits right halfway between 17.5 cm at 6.0 N and 20.0 cm at 8.0 N!).',
      ],
      watchOut:
        'Stopping at 8.75 cm is the #1 mistake! That number is only the extension, whereas the question explicitly asks for the "total length". Always do a quick sanity check against the table: 7.0 N is halfway between 6.0 N (17.5 cm) and 8.0 N (20.0 cm), so your answer MUST land right at 18.75 cm.',
    },
    '2:(a)': {
      inPlainEnglish:
        'Look at Fig. 2.1 between 0 N and 12.0 N and state the TWO visual features of that line that prove Spring A obeys Hooke’s law.',
      conceptFromZero:
        'Hooke’s law says that extension is directly proportional to load (F = k × x). On ANY graph in physics, direct proportionality between two quantities is proven by two strict visual tests together: the line must be straight (constant ratio) AND it must start right at the origin (0, 0) (zero force means zero stretch).',
      steps: [
        'Inspect Fig. 2.1 from 0 N up to 12.0 N and state the first visual feature: the graph is a straight line.',
        'Inspect where the line begins and state the second visual feature: it passes through the origin (0, 0).',
        'Combine both points cleanly for the 2 marks: "Up to 12.0 N, the graph is a straight line that passes through the origin (0, 0)."',
      ],
      watchOut:
        'Writing only "it is a straight line" only scores 1 out of 2 marks! A straight line that does NOT go through (0, 0) is NOT directly proportional. Whenever a 2-mark question asks how a graph shows direct proportionality or Hooke’s law, ALWAYS give both: (1) straight line AND (2) passes through the origin (0, 0).',
    },
    '2:(b)': {
      inPlainEnglish:
        'Read one single force value off the vertical y-axis of Fig. 2.1: the load at the exact spot where the straight line begins to curve.',
      conceptFromZero:
        'The limit of proportionality is the maximum load up to which the spring still stretches in direct proportion to the force. On a Load–Extension graph, you find it by following the straight line upward from (0, 0) until the very first point where it bends off the straight path, then reading across to the Load axis.',
      steps: [
        'Place a ruler mentally along the straight section of Fig. 2.1 starting from (0, 0).',
        'Follow it upwards until the line first starts bending away to the right — that happens at the point (4.0 cm, 12.0 N).',
        'Read the Load value on the vertical y-axis at that point: 12.0 N.',
      ],
      watchOut:
        'Do not read the horizontal x-axis value (4.0 cm) by mistake, and do not read the very top end of the curve (16.0 N)! Check the unit printed on the answer line (N) so you definitely read the Load axis, and stop where the straight line ends, not where the graph finishes.',
    },
    '2:(c)': {
      inPlainEnglish:
        'Use the straight-line part of Fig. 2.1 to calculate Spring A’s spring constant k, making sure your final answer is in N/m.',
      conceptFromZero:
        'Because Load (F) is on the y-axis and Extension (x) is on the x-axis, the spring constant k equals the gradient (F ÷ x) of the straight-line section through (0, 0). Picking the largest clean point on the straight line (12.0 N, 4.0 cm) keeps reading errors tiny, and converting cm to m gives the required N/m unit.',
      steps: [
        'Read a clear point on the straight-line section of Fig. 2.1: at F = 12.0 N, extension x = 4.0 cm.',
        'Convert the extension from centimetres to metres: x = 4.0 ÷ 100 = 0.040 m.',
        'Apply the Hooke’s law formula: k = F ÷ x = 12.0 ÷ 0.040.',
        'Divide carefully: 12.0 ÷ 0.040 = 1200 ÷ 4 = 300 N/m.',
      ],
      watchOut:
        'Forgetting to convert 4.0 cm into 0.040 m gives 12.0 ÷ 4.0 = 3.0 N/cm — which loses the accuracy mark because the answer line demands N/m! Also never read a point from the curved part (such as 16.0 N, 7.5 cm), where k is no longer constant.',
    },
    '2:(d)': {
      inPlainEnglish:
        'You are given a stiffer spring (Spring B, k = 600 N/m) loaded with 12.0 N. Do TWO things: calculate how much it stretches, and describe how its line on Fig. 2.1 would look compared to Spring A.',
      conceptFromZero:
        'Spring B has k = 600 N/m, which is double Spring A’s k = 300 N/m. Double the stiffness means it is twice as hard to stretch, so under the exact same 12.0 N force it only stretches HALF as far. On a Load (y) vs Extension (x) graph, reaching the same height (12.0 N) in half the horizontal distance produces a steeper straight line from (0, 0).',
      steps: [
        'Calculate Spring B’s extension at 12.0 N using x = F ÷ k: x = 12.0 ÷ 600 = 0.020 m.',
        'Convert 0.020 m into centimetres so it matches the graph’s x-axis: 0.020 × 100 = 2.0 cm (exactly half of Spring A’s 4.0 cm).',
        'Picture plotting Spring B on Fig. 2.1: it still starts at (0, 0) and runs in a straight line because it obeys Hooke’s law up to 12.0 N, ending at (2.0 cm, 12.0 N).',
        'Describe the comparison clearly for the second mark: Spring B’s graph is a steeper straight line passing through the origin (0, 0) (with twice the gradient of Spring A).',
      ],
      watchOut:
        'Make sure you answer BOTH halves of the prompt — many students calculate 2.0 cm and forget to describe the graph! And do not confuse "smaller extension" with "flatter line": because Extension is on the horizontal axis, a smaller horizontal stretch at 12.0 N makes the line STEEPER, not flatter.',
    },
    '3:(a)': {
      inPlainEnglish:
        'Find the downward force (weight in newtons) caused by gravity pulling on a 400 g mass, using g = 9.8 N/kg.',
      conceptFromZero:
        'Mass (how much matter is in an object, measured in grams or kilograms) is NOT the same thing as weight (the gravitational force pulling it down, measured in newtons). To turn mass into weight, use W = m × g — and because g is given in N/kg, you MUST convert grams to kilograms first by dividing by 1000.',
      steps: [
        'Convert the mass from grams to kilograms: m = 400 ÷ 1000 = 0.400 kg.',
        'Write the weight formula: W = m × g.',
        'Substitute the numbers: W = 0.400 × 9.8 = 3.92 N.',
        'State the final answer as 3.92 N (or 3.9 N to 2 significant figures — keep 3.92 N handy for part (b) to avoid rounding error).',
      ],
      watchOut:
        'Never plug 400 g straight into W = m × g! Doing 400 × 9.8 = 3920 N makes a tiny lab weight sound as heavy as a small car. Always divide grams by 1000 to get kilograms before multiplying by 9.8.',
    },
    '3:(b)': {
      inPlainEnglish:
        'Find how much the spring stretched in METRES, and then use your weight from part (a) to calculate its spring constant k in N/m.',
      conceptFromZero:
        'This puts two core spring rules together: first find the pure extension by subtracting the unloaded length from the loaded length (x = L − L₀), convert cm to m (÷ 100), and then apply Hooke’s law (k = F ÷ x) using the weight as the stretching force F.',
      steps: [
        'Find the extension in centimetres: x = loaded length − original length = 19.0 − 15.0 = 4.0 cm.',
        'Convert centimetres to metres (dividing by 100): x = 4.0 ÷ 100 = 0.040 m.',
        'Write the Hooke’s law formula: k = F ÷ x, using the unrounded weight F = 3.92 N from part (a).',
        'Calculate k = 3.92 ÷ 0.040 = 392 ÷ 4 = 98 N/m.',
      ],
      watchOut:
        'Do not divide by the total length 0.19 m instead of the extension 0.040 m! Also write out "x = 0.040 m" clearly in your working because the prompt specifically asks for the extension in metres (worth 1 full mark), and use unrounded 3.92 N so you land on the exact value 98 N/m.',
    },
    '3:(c)': {
      inPlainEnglish:
        'After hanging a heavy 15 N load on the spring, the student thinks they may have permanently ruined (over-stretched) it. Explain the simple hands-on test to check for sure.',
      conceptFromZero:
        'A spring that is still behaving elastically will always bounce all the way back to its exact original unstretched length (15.0 cm) the moment you remove the weights. A permanently (plastically) deformed spring cannot fully bounce back, so it stays measurably longer than 15.0 cm even with nothing hanging on it.',
      steps: [
        'First action (1 mark): remove ALL weights / loads completely from the spring and re-measure its unloaded length with the ruler.',
        'Second step — the decision rule (1 mark): compare the new unloaded length with the original 15.0 cm.',
        'State the clear conclusion: if the new unloaded length is greater than 15.0 cm (it does not return to 15.0 cm), the spring has been permanently stretched.',
      ],
      watchOut:
        'Do not say "just look at whether the graph curves"! A curving graph tells you the limit of proportionality was passed, NOT definite proof of permanent stretch. You MUST state both: (1) remove all loads and re-measure, AND (2) compare against the original 15.0 cm length.',
    },
    '4:(a)': {
      inPlainEnglish:
        'This Paper 6 practical question asks WHY a good student does TWO specific things in Fig. 4.1: adds a horizontal pointer pin at the bottom of the spring, AND puts their eye level with the ruler.',
      conceptFromZero:
        'Measuring the bottom coil of a hanging spring against a ruler a few centimetres behind it is tricky because the gap lets your line of sight skew high or low — that viewing-angle shift is called parallax error. A horizontal pointer pin extends right over to the ruler markings to give a sharp reference edge, and viewing perpendicularly at eye level guarantees your line of sight is dead straight across the scale.',
      steps: [
        'Explain the horizontal pointer pin (1 mark): it sits close to the ruler markings, giving a clear, sharp reference point against the millimetre scale (reducing the gap between spring and ruler).',
        'Explain viewing at eye level (1 mark): viewing the ruler perpendicularly at eye level prevents parallax error.',
        'Keep both reasons distinct in your answer so the examiner can easily award both marks.',
      ],
      watchOut:
        'Never write a lazy one-liner like "to make the reading more accurate" — IGCSE Paper 6 mark schemes almost never accept "more accurate" on its own. You MUST name "parallax error" for eye-level viewing AND explain how the pointer pin aligns closely with the scale.',
    },
    '4:(b)': {
      inPlainEnglish:
        'Give TWO extra practical improvements (different from the pointer pin and eye-level viewing in part (a)) that make the length measurements more accurate and reliable.',
      conceptFromZero:
        'In a spring practical, readings go wrong in three common ways: a tilted ruler makes lengths look wrong (systematic error), reading a swinging or bouncing spring gives random errors, and taking each reading only once misses human slips or permanent stretching. Fixing any two of these makes the data far more trustworthy.',
      steps: [
        'Improvement option 1 (ruler alignment): clamp the metre ruler strictly vertical and check it against the bench using a set square (or plumb line).',
        'Improvement option 2 (motion control): wait until the spring has completely stopped oscillating (bouncing or swinging) before taking each reading.',
        'Improvement option 3 (reliability & repeat check): repeat the readings while unloading the masses one by one and calculate the mean (average) length for each load.',
        'Write any TWO of these clear, specific steps to collect both marks.',
      ],
      watchOut:
        'Do not repeat "read at eye level" or "use a pointer pin" — those were already covered in part (a), so repeating them scores 0! Also avoid vague filler like "measure carefully"; always name the exact tool or action (set square, wait for oscillations to stop, or repeat while unloading and average).',
    },
    '4:(c)': {
      inPlainEnglish:
        'Name ONE sensible safety step to protect yourself from getting hurt during this spring-stretching experiment.',
      conceptFromZero:
        'A heavily stretched metal spring stores elastic energy: if it snaps or slips off the hook, the sharp metal wire can whip violently towards your face. At the same time, heavy slotted masses hanging off a tall clamp stand can slip off or tip the stand onto your feet.',
      steps: [
        'Pick one clear, specific hazard in this spring lab: either the spring snapping under heavy load, or slotted masses falling / the stand toppling.',
        'State the matching safety precaution clearly: "Wear safety goggles in case the stretched spring snaps and hits your eyes."',
        '(Alternative valid answers that also earn the full mark: place a soft mat or box underneath the hanging masses / keep feet clear in case masses fall, OR place a counterweight / G-clamp on the retort stand base so it cannot tip over.)',
      ],
      watchOut:
        'Do not write generic science-room rules like "don’t run in the lab" or "wear a lab coat" — examiners want a precaution directly linked to THIS apparatus (safety goggles for a snapping spring, or keeping feet clear / clamping the stand for heavy falling masses).',
    },
  },
};

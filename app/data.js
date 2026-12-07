export const MC = [
  {
    topic: 'Computer Science Basics',
    difficulty: 'Easy',
    prompt: 'A program reads temperature measurements and publishes their average. Which action is an example of processing?',
    options: ['Reading a measurement from the sensor', 'Calculating the average of the measurements', 'Displaying the average on a screen', 'Saving the measurements to a file'],
    answer: 1,
  },
  {
    topic: 'Computer Science Basics',
    difficulty: 'Medium',
    prompt: 'An algorithm always adds 2 to a positive integer and repeats until it reaches 15 exactly. Which input shows that the algorithm does not terminate for every positive integer?',
    options: ['5', '11', '13', '12'],
    answer: 3,
  },
  {
    topic: 'Python Fundamentals',
    difficulty: 'Easy',
    prompt: 'What will be printed?',
    code: `a = 29
print(a // 6, a % 6)`,
    options: ['4 5', '5 4', '4 4', '5 5'],
    answer: 0,
  },
  {
    topic: 'Python Fundamentals',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `text = "notebook"
print(text[1:5:2] + text[-2:])`,
    options: ['otoo', 'neok', 'oeok', 'oeoo'],
    answer: 2,
  },
  {
    topic: 'Python Fundamentals',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `a = 3
b = a + 4
a, b = b - a, a * b
print(a, b)`,
    options: ['4 28', '7 21', '3 28', '4 21'],
    answer: 3,
  },
  {
    topic: 'Python Fundamentals',
    difficulty: 'Medium',
    prompt: 'Which error occurs when this code runs?',
    code: `minutes = "12"
seconds = 30
print(minutes * 60 + seconds)`,
    options: ['ValueError', 'TypeError', 'NameError', 'No error occurs'],
    answer: 1,
  },
  {
    topic: 'Decision Structures',
    difficulty: 'Easy',
    prompt: 'What will be printed?',
    code: `weight = 10
if weight < 10:
    print("Small")
elif weight <= 15:
    print("Medium")
else:
    print("Large")`,
    options: ['Small', 'Small Medium', 'Medium', 'Large'],
    answer: 2,
  },
  {
    topic: 'Decision Structures',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `score = 68
bonus = 7
if score >= 60:
    score += bonus
if score >= 75:
    print("Merit")
elif score >= 60:
    print("Pass")
else:
    print("Retry")`,
    options: ['Merit', 'Pass', 'Retry', 'Nothing is printed'],
    answer: 0,
  },
  {
    topic: 'Decision Structures',
    difficulty: 'Hard',
    prompt: 'What will be printed?',
    code: `n = 2
d = 0
if n > 3 and n % d == 0:
    print("A")
elif not (d != 0 or n < 2) and n % 2 == 0:
    print("B")
else:
    print("C")`,
    options: ['A', 'C', 'ZeroDivisionError occurs before anything is printed', 'B'],
    answer: 3,
  },
  {
    topic: 'Loops',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `total = 0
for n in range(2, 12, 3):
    if n % 2 == 0:
        total += n
    else:
        total -= n
print(total)`,
    options: ['6', '-6', '5', '26'],
    answer: 1,
  },
  {
    topic: 'Loops',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `n = 40628
count = 0
while n > 0:
    digit = n % 10
    if digit > count:
        count += 1
    n //= 10
print(count)`,
    options: ['3', '5', '4', '2'],
    answer: 2,
  },
  {
    topic: 'Loops',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `total = 0
for n in range(1, 8):
    if n % 3 == 0:
        continue
    total += n
    if total > 10:
        break
print(n, total)`,
    options: ['4 7', '7 19', '5 12', '5 15'],
    answer: 2,
  },
  {
    topic: 'Loops',
    difficulty: 'Hard',
    prompt: 'What will be printed?',
    code: `total = 0
for row in range(1, 5):
    for col in range(1, 5):
        if row + col > 5:
            break
        if row * col % 2 == 0:
            continue
        total += row + col
print(total)`,
    options: ['6', '16', '20', '10'],
    answer: 3,
  },
  {
    topic: 'Functions',
    difficulty: 'Easy',
    prompt: 'What will be printed?',
    code: `def remainder(total, size):
    return total % size

left = remainder(17, 5)
print(left + 3)`,
    options: ['5', '2', '6', '20'],
    answer: 0,
  },
  {
    topic: 'Functions',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `def adjust(value):
    value += 4

points = 6
result = adjust(points)
print(points, result)`,
    options: ['10 10', '6 None', '6 10', '10 None'],
    answer: 1,
  },
  {
    topic: 'Functions',
    difficulty: 'Hard',
    prompt: 'What will be printed?',
    code: `step = 3

def update(n, step=2):
    if n % 2 == 0:
        return n // 2 + step
    return n * step

def apply(n):
    return update(update(n, step))

step = 4
print(apply(5), apply(6))`,
    options: ['9 12', '12 28', '12 14', '14 12'],
    answer: 2,
  },
  {
    topic: 'Math and Random Modules',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `import math

x = -2.4
print(math.floor(x) + math.ceil(3.2), int(x))`,
    options: ['1 -2', '2 -2', '0 -3', '1 -3'],
    answer: 0,
  },
  {
    topic: 'Math and Random Modules',
    difficulty: 'Medium',
    prompt: 'Which is the complete set of possible values printed by this code?',
    code: `import random

n = random.randrange(4, 13, 3)
print(n // 2)`,
    options: ['{2, 3, 5, 6}', '{2, 3, 4, 5, 6}', '{4, 7, 10}', '{2, 3, 5}'],
    answer: 3,
  },
  {
    topic: 'Files',
    difficulty: 'Easy',
    prompt: 'A text file already contains several lines. Which open() mode lets you write a new line at the end while keeping the existing content?',
    options: ['"w"', '"a"', '"r"', '"x"'],
    answer: 1,
  },
  {
    topic: 'Files',
    difficulty: 'Medium',
    prompt: 'What will be printed? Assume the program can read and write data.txt.',
    code: `with open("data.txt", "w") as file:
    file.write("6\\n10\\n14\\n")

with open("data.txt") as file:
    first = int(file.readline())
    rest = 0
    for line in file:
        rest += int(line)
print(rest - first)`,
    options: ['24', '30', '18', '8'],
    answer: 2,
  },
  {
    topic: 'Exception Handling',
    difficulty: 'Medium',
    prompt: 'Which exception prevents this program from printing a value?',
    code: `try:
    print(int("3.5") // 0)
except ZeroDivisionError:
    print("Cannot divide by zero")`,
    options: ['ValueError', 'ZeroDivisionError', 'TypeError', 'No exception prevents output'],
    answer: 0,
  },
  {
    topic: 'Exception Handling',
    difficulty: 'Hard',
    prompt: 'What will be printed?',
    code: `total = 0
for text in ("5", "x", "2"):
    try:
        total += int(text)
    except ValueError:
        total -= 2
    else:
        total *= 2
    finally:
        total += 1
print(total)`,
    options: ['22', '24', '25', '20'],
    answer: 2,
  },
  {
    topic: 'Lists, Tuples and 2D Lists',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `numbers = [2, 7, 4, 9]
part = numbers[1:3]
part[0] = 5
numbers.pop(2)
print(numbers, part)`,
    options: ['[2, 5, 9] [5, 4]', '[2, 7, 9] [5, 4]', '[2, 7, 4] [5, 4]', '[2, 7, 9] [7, 4]'],
    answer: 1,
  },
  {
    topic: 'Lists, Tuples and 2D Lists',
    difficulty: 'Medium',
    prompt: 'What will be printed?',
    code: `values = (8, 3, 6, 1)
first, second = values[1:3]
result = (second - first,) + values[-1:]
print(result)`,
    options: ['(3,)', '(3, 6)', '4', '(3, 1)'],
    answer: 3,
  },
  {
    topic: 'Lists, Tuples and 2D Lists',
    difficulty: 'Hard',
    prompt: 'What will be printed?',
    code: `grid = [[1, 2], [3, 4]]
copy = grid[:]
copy[0][1] = 7
copy[1] = [8, 9]
print(grid[0][1] + grid[1][0], copy[1][0])`,
    options: ['10 8', '15 8', '5 8', '10 3'],
    answer: 0,
  },
];

export const CD = [
  {
    topic: 'Decision Structures',
    difficulty: 'Easy',
    title: 'Workshop Admission',
    prompt: 'A lab workshop admits students who meet the age and permission rules. Anyone aged 16 or older may enter. A student aged 13 through 15 may enter only with written permission. Students under 13 cannot enter. Print the admission decision for one student.',
    input: 'One line with an integer `age` and an integer `permission`, separated by a space. A permission value of `1` means the student has written permission, and `0` means they do not.',
    output: 'Print `ADMIT` if the student may enter or `DENY` otherwise.',
    constraints: '0 ≤ age ≤ 120. Permission is 0 or 1.',
    samples: [
      { input: '14 1', output: 'ADMIT' },
      { input: '14 0', output: 'DENY' },
    ],
    tests: [
      { input: '12 1', output: 'DENY' },
      { input: '13 1', output: 'ADMIT' },
      { input: '15 0', output: 'DENY' },
      { input: '16 0', output: 'ADMIT' },
      { input: '45 1', output: 'ADMIT' },
    ],
    solution: `age, permission = map(int, input().split())
if age >= 16 or (13 <= age <= 15 and permission == 1):
    print("ADMIT")
else:
    print("DENY")`,
  },
  {
    topic: 'Loops',
    difficulty: 'Medium',
    title: 'Rising Readings',
    prompt: 'A sensor reports a sequence of readings. Compare each reading after the first with the immediately preceding reading. Count how many times the reading strictly increases and add up the sizes of those increases. Equal or lower readings do not count.',
    input: 'The first line contains `n`. The second line contains `n` space-separated integer readings, in the order received.',
    output: 'Print the number of increases and then the sum of their sizes on one line, separated by one space.',
    constraints: '1 ≤ n ≤ 100. Each reading is between −1,000 and 1,000 inclusive. Use a loop to process the sequence.',
    samples: [
      { input: '6\n3 7 7 2 5 4', output: '2 7' },
      { input: '4\n9 8 8 2', output: '0 0' },
    ],
    tests: [
      { input: '1\n40', output: '0 0' },
      { input: '3\n4 4 4', output: '0 0' },
      { input: '5\n-7 -2 -4 3 0', output: '2 12' },
      { input: '5\n9 4 6 1 2', output: '2 3' },
      { input: '5\n-1000 -1 0 1 1000', output: '4 2000' },
    ],
    solution: `n = int(input())
readings = list(map(int, input().split()))
count = 0
total = 0
for i in range(1, n):
    change = readings[i] - readings[i - 1]
    if change > 0:
        count += 1
        total += change
print(count, total)`,
  },
  {
    topic: 'Functions',
    difficulty: 'Medium',
    title: 'Delivery Quotes',
    prompt: 'Define a function `delivery_cost(weight, express)` that returns the delivery price as an integer. The base price covers up to 3 kilograms and costs 6 dollars. Each kilogram above 3 adds 2 dollars. Express delivery adds 5 dollars to the resulting price. Call the function for each of two parcels, then print both prices and their total.',
    input: 'Two lines, one per parcel. Each line contains the integer weight in kilograms followed by an integer express flag. The flag `1` means express delivery, and `0` means standard delivery.',
    output: 'Print three integers separated by spaces on one line: the first price, the second price, and their sum. The function must return its price without printing anything.',
    constraints: '1 ≤ weight ≤ 30. The express flag is 0 or 1.',
    samples: [
      { input: '3 0\n5 1', output: '6 15 21' },
      { input: '1 1\n4 0', output: '11 8 19' },
    ],
    tests: [
      { input: '3 1\n3 0', output: '11 6 17', check: { args: [3, 1], returns: 11 } },
      { input: '1 0\n2 1', output: '6 11 17', check: { args: [1, 0], returns: 6 } },
      { input: '4 1\n5 0', output: '13 10 23', check: { args: [4, 0], returns: 8 } },
      { input: '30 0\n30 1', output: '60 65 125', check: { args: [30, 1], returns: 65 } },
      { input: '8 1\n2 0', output: '21 6 27', check: { args: [8, 1], returns: 21 } },
    ],
    solution: `def delivery_cost(weight, express):
    cost = 6
    if weight > 3:
        cost += (weight - 3) * 2
    if express == 1:
        cost += 5
    return cost

weight1, express1 = map(int, input().split())
weight2, express2 = map(int, input().split())
first = delivery_cost(weight1, express1)
second = delivery_cost(weight2, express2)
print(first, second, first + second)`,
  },
  {
    topic: 'Files and Exception Handling',
    difficulty: 'Medium',
    title: 'Stock Change Log',
    prompt: 'Read the name of a text file and process its stock changes. Strip surrounding whitespace from each line. Ignore blank lines. Convert every other line with `int()` and add the result to a running total, including zero and negative values. If conversion raises `ValueError`, count that line as invalid and continue. If opening the file raises an I/O exception, report that the file is missing.',
    input: 'One line of standard input contains the filename. The examples list any file provided to the program. The browser supplies the file contents when you call `open(filename)`.',
    output: 'If the file opens, print the sum of valid changes and the number of invalid lines, separated by one space. If the file is missing, print only `FILE NOT FOUND`. If no lines contain valid integers, the sum is 0.',
    constraints: 'A supplied file has 0 to 100 lines. Valid changes are integers between −1,000 and 1,000 inclusive. Every named file is either readable or missing. Use `except ValueError` for invalid changes and `except IOError` for a missing file.',
    samples: [
      { input: 'stock.txt', files: { 'stock.txt': ' 12\n-5\nunknown\n\n3\n' }, output: '10 1' },
      { input: 'missing.txt', files: {}, output: 'FILE NOT FOUND' },
    ],
    tests: [
      { input: 'morning.txt', files: { 'morning.txt': ' 4 \n\n \t \n-9\n0\n3.5\n+2' }, output: '-3 1' },
      { input: 'empty.txt', files: { 'empty.txt': '' }, output: '0 0' },
      { input: 'invalid.txt', files: { 'invalid.txt': 'lost\n\n12 34\nnone\n' }, output: '0 3' },
      { input: 'evening.txt', files: { 'evening.txt': '-1000\n1000\n0\n' }, output: '0 0' },
      { input: 'unlisted.txt', files: {}, output: 'FILE NOT FOUND' },
    ],
    solution: `filename = input()
total = 0
invalid = 0

try:
    with open(filename) as changes:
        for line in changes:
            entry = line.strip()
            if not entry:
                continue
            try:
                total += int(entry)
            except ValueError:
                invalid += 1
except IOError:
    print("FILE NOT FOUND")
else:
    print(total, invalid)`,
  },
  {
    topic: 'Lists and 2D Lists',
    difficulty: 'Hard',
    title: 'Strongest Column',
    prompt: 'Store a grid of scores as a 2D list. A column qualifies when it contains no negative values. Find the qualifying column with the largest sum. If multiple qualifying columns have the same largest sum, choose the leftmost. A column of all zeros qualifies.',
    input: 'The first line contains two integers, `r` and `c`, giving the number of rows and columns. The next `r` lines each contain exactly `c` space-separated integers.',
    output: 'Print the winning column number (starting at 1 from the left) and its sum, separated by a space. If no column qualifies, print only `NONE`.',
    constraints: '1 ≤ r, c ≤ 20. Each score is between −100 and 100 inclusive. Use loops to examine the 2D list.',
    samples: [
      { input: '3 4\n1 8 0 2\n5 -1 2 4\n0 7 4 1', output: '4 7' },
      { input: '2 3\n-1 0 3\n10 3 0', output: '2 3' },
    ],
    tests: [
      { input: '2 3\n-1 8 -2\n6 -4 9', output: 'NONE' },
      { input: '1 4\n-3 0 0 -1', output: '2 0' },
      { input: '2 3\n1 2 3\n5 4 3', output: '1 6' },
      { input: '3 2\n100 6\n100 4\n-1 2', output: '2 12' },
      { input: '3 1\n0\n12\n100', output: '1 112' },
    ],
    solution: `rows, cols = map(int, input().split())
grid = []
for row in range(rows):
    grid.append(list(map(int, input().split())))

best_column = None
best_total = -1
for col in range(cols):
    total = 0
    qualifies = True
    for row in range(rows):
        score = grid[row][col]
        if score < 0:
            qualifies = False
            break
        total += score
    if qualifies and total > best_total:
        best_column = col + 1
        best_total = total

if best_column is None:
    print("NONE")
else:
    print(best_column, best_total)`,
  },
];

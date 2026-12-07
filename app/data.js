export const MC = [
  {
    topic: 'Основы информатики',
    difficulty: 'Лёгкий',
    prompt: 'Программа считывает показания температуры и выводит их среднее значение. Какое действие относится к обработке данных?',
    options: ['Считывание показания с датчика', 'Вычисление среднего значения показаний', 'Вывод среднего значения на экран', 'Сохранение показаний в файл'],
    answer: 1,
  },
  {
    topic: 'Основы информатики',
    difficulty: 'Средний',
    prompt: 'Алгоритм получает положительное целое число и прибавляет к нему 2, пока результат не станет равен ровно 15. При каком из указанных начальных значений алгоритм не завершится?',
    options: ['5', '11', '13', '12'],
    answer: 3,
  },
  {
    topic: 'Основы Python',
    difficulty: 'Лёгкий',
    prompt: 'Что выведет программа?',
    code: `a = 29
print(a // 6, a % 6)`,
    options: ['4 5', '5 4', '4 4', '5 5'],
    answer: 0,
  },
  {
    topic: 'Основы Python',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
    code: `text = "notebook"
print(text[1:5:2] + text[-2:])`,
    options: ['otoo', 'neok', 'oeok', 'oeoo'],
    answer: 2,
  },
  {
    topic: 'Основы Python',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
    code: `a = 3
b = a + 4
a, b = b - a, a * b
print(a, b)`,
    options: ['4 28', '7 21', '3 28', '4 21'],
    answer: 3,
  },
  {
    topic: 'Основы Python',
    difficulty: 'Средний',
    prompt: 'Какая ошибка возникнет при выполнении этого кода?',
    code: `minutes = "12"
seconds = 30
print(minutes * 60 + seconds)`,
    options: ['ValueError', 'TypeError', 'NameError', 'Ошибки не будет'],
    answer: 1,
  },
  {
    topic: 'Условные конструкции',
    difficulty: 'Лёгкий',
    prompt: 'Что выведет программа?',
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
    topic: 'Условные конструкции',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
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
    options: ['Merit', 'Pass', 'Retry', 'Программа ничего не выведет'],
    answer: 0,
  },
  {
    topic: 'Условные конструкции',
    difficulty: 'Сложный',
    prompt: 'Что выведет программа?',
    code: `n = 2
d = 0
if n > 3 and n % d == 0:
    print("A")
elif not (d != 0 or n < 2) and n % 2 == 0:
    print("B")
else:
    print("C")`,
    options: ['A', 'C', 'Возникнет исключение ZeroDivisionError, прежде чем программа что-либо выведет', 'B'],
    answer: 3,
  },
  {
    topic: 'Циклы',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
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
    topic: 'Циклы',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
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
    topic: 'Циклы',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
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
    topic: 'Циклы',
    difficulty: 'Сложный',
    prompt: 'Что выведет программа?',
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
    topic: 'Функции',
    difficulty: 'Лёгкий',
    prompt: 'Что выведет программа?',
    code: `def remainder(total, size):
    return total % size

left = remainder(17, 5)
print(left + 3)`,
    options: ['5', '2', '6', '20'],
    answer: 0,
  },
  {
    topic: 'Функции',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
    code: `def adjust(value):
    value += 4

points = 6
result = adjust(points)
print(points, result)`,
    options: ['10 10', '6 None', '6 10', '10 None'],
    answer: 1,
  },
  {
    topic: 'Функции',
    difficulty: 'Сложный',
    prompt: 'Что выведет программа?',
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
    topic: 'Модули math и random',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
    code: `import math

x = -2.4
print(math.floor(x) + math.ceil(3.2), int(x))`,
    options: ['1 -2', '2 -2', '0 -3', '1 -3'],
    answer: 0,
  },
  {
    topic: 'Модули math и random',
    difficulty: 'Средний',
    prompt: 'Какое множество содержит все возможные значения, которые может вывести эта программа?',
    code: `import random

n = random.randrange(4, 13, 3)
print(n // 2)`,
    options: ['{2, 3, 5, 6}', '{2, 3, 4, 5, 6}', '{4, 7, 10}', '{2, 3, 5}'],
    answer: 3,
  },
  {
    topic: 'Работа с файлами',
    difficulty: 'Лёгкий',
    prompt: 'Текстовый файл уже содержит несколько строк. Какой режим функции open() позволяет дописать новую строку в конец файла и сохранить его текущее содержимое?',
    options: ['"w"', '"a"', '"r"', '"x"'],
    answer: 1,
  },
  {
    topic: 'Работа с файлами',
    difficulty: 'Средний',
    prompt: 'Что выведет программа? Считайте, что у неё есть доступ на чтение и запись файла data.txt.',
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
    topic: 'Обработка исключений',
    difficulty: 'Средний',
    prompt: 'Какое исключение приводит к тому, что программа ничего не выводит?',
    code: `try:
    print(int("3.5") // 0)
except ZeroDivisionError:
    print("Cannot divide by zero")`,
    options: ['ValueError', 'ZeroDivisionError', 'TypeError', 'Программа выполнит вывод'],
    answer: 0,
  },
  {
    topic: 'Обработка исключений',
    difficulty: 'Сложный',
    prompt: 'Что выведет программа?',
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
    topic: 'Списки, кортежи и двумерные списки',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
    code: `numbers = [2, 7, 4, 9]
part = numbers[1:3]
part[0] = 5
numbers.pop(2)
print(numbers, part)`,
    options: ['[2, 5, 9] [5, 4]', '[2, 7, 9] [5, 4]', '[2, 7, 4] [5, 4]', '[2, 7, 9] [7, 4]'],
    answer: 1,
  },
  {
    topic: 'Списки, кортежи и двумерные списки',
    difficulty: 'Средний',
    prompt: 'Что выведет программа?',
    code: `values = (8, 3, 6, 1)
first, second = values[1:3]
result = (second - first,) + values[-1:]
print(result)`,
    options: ['(3,)', '(3, 6)', '4', '(3, 1)'],
    answer: 3,
  },
  {
    topic: 'Списки, кортежи и двумерные списки',
    difficulty: 'Сложный',
    prompt: 'Что выведет программа?',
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
    topic: 'Условные конструкции',
    difficulty: 'Лёгкий',
    title: 'Допуск к практикуму',
    prompt: 'На лабораторный практикум допускают всех, кому исполнилось 16 лет. Участникам от 13 до 15 лет включительно требуется письменное разрешение. Участников младше 13 лет не допускают. Определите, можно ли допустить одного участника.',
    input: 'В одной строке через пробел даны два целых числа: возраст `age` и признак наличия разрешения `permission`. Значение `1` означает, что письменное разрешение есть, а `0` — что его нет.',
    output: 'Выведите `ADMIT`, если участника можно допустить, или `DENY` в остальных случаях.',
    constraints: 'Возраст `age` — целое число от 0 до 120 включительно. Значение `permission` равно 0 или 1.',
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
    topic: 'Циклы',
    difficulty: 'Средний',
    title: 'Рост показаний датчика',
    prompt: 'Датчик передаёт последовательность показаний. Сравните каждое показание, кроме первого, с предыдущим. Посчитайте, сколько раз показание выросло, и сложите величины всех таких приростов. Если показание осталось прежним или уменьшилось, пропустите его.',
    input: 'В первой строке дано количество показаний `n`. Во второй строке через пробел даны `n` целых чисел в порядке поступления показаний.',
    output: 'Выведите в одной строке через пробел количество приростов и сумму их величин.',
    constraints: '1 ≤ n ≤ 100. Каждое показание — целое число от −1000 до 1000 включительно. Используйте цикл для обработки последовательности.',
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
    topic: 'Функции',
    difficulty: 'Средний',
    title: 'Расчёт стоимости доставки',
    prompt: 'Напишите функцию `delivery_cost(weight, express)`, которая возвращает стоимость доставки целым числом. Доставка посылки весом до 3 кг включительно стоит 6 долларов. За каждый килограмм сверх 3 кг доплачивают 2 доллара. Экспресс-доставка увеличивает рассчитанную стоимость ещё на 5 долларов. Вызовите функцию для каждой из двух посылок и выведите стоимость доставки каждой посылки и общую сумму.',
    input: 'Даны две строки, по одной на посылку. В каждой строке через пробел даны целый вес в килограммах и целочисленный признак экспресс-доставки. Значение `1` означает экспресс-доставку, а `0` — стандартную доставку.',
    output: 'Выведите в одной строке через пробел три целых числа в следующем порядке — стоимость доставки первой посылки, стоимость доставки второй посылки и их сумму. Функция должна возвращать стоимость, ничего не выводя.',
    constraints: '1 ≤ weight ≤ 30. Значение `express` равно 0 или 1.',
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
    topic: 'Файлы и обработка исключений',
    difficulty: 'Средний',
    title: 'Журнал изменений складских остатков',
    prompt: 'Считайте имя текстового файла и обработайте записанные в нём изменения складских остатков. Удалите пробельные символы с начала и конца каждой строки. Если после этого строка пуста, пропустите её. Каждую непустую строку преобразуйте функцией `int()` и прибавьте результат к сумме, включая нулевые и отрицательные значения. Если преобразование вызывает `ValueError`, посчитайте строку как некорректную и продолжите обработку. Если при открытии файла возникает исключение ввода-вывода, сообщите, что файл отсутствует.',
    input: 'На стандартный ввод подаётся одна строка с именем файла. Если файл существует, его содержимое показано в примере и доступно программе через `open(filename)`.',
    output: 'Если файл открылся, выведите через пробел сумму корректных изменений и количество некорректных строк. Если файл отсутствует, выведите только `FILE NOT FOUND`. Если в файле нет корректных целых чисел, сумма равна 0.',
    constraints: 'В предоставленном файле от 0 до 100 строк. Корректные изменения — целые числа от −1000 до 1000 включительно. Файл с указанным именем либо доступен для чтения, либо отсутствует. Используйте `except ValueError` для некорректных строк и `except IOError` для отсутствующего файла.',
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
    topic: 'Списки и двумерные списки',
    difficulty: 'Сложный',
    title: 'Столбец с наибольшей суммой',
    prompt: 'Сохраните таблицу баллов в виде двумерного списка. Столбец подходит, если в нём нет отрицательных значений. Найдите подходящий столбец с наибольшей суммой значений. Если таких столбцов несколько, выберите самый левый. Столбец из одних нулей тоже подходит.',
    input: 'В первой строке даны два целых числа `r` и `c` — количество строк и столбцов. В каждой из следующих `r` строк дано ровно `c` целых чисел через пробел.',
    output: 'Выведите через пробел номер выбранного столбца и сумму его значений. Нумерация столбцов начинается с 1 и идёт слева направо. Если подходящих столбцов нет, выведите только `NONE`.',
    constraints: '1 ≤ r, c ≤ 20. Каждый балл — целое число от −100 до 100 включительно. Используйте циклы для обхода двумерного списка.',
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

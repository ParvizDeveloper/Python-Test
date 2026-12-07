import { CD, MC } from '../../data';

export async function POST(request) {
  const choices = await request.json().catch(() => null);
  if (!Array.isArray(choices) || choices.length !== MC.length || choices.some((choice) => (
    choice !== null && (!Number.isInteger(choice) || choice < 0 || choice >= 4)
  ))) {
    return Response.json({ error: 'Неверный формат ответов на вопросы с выбором.' }, { status: 400 });
  }

  return Response.json({
    answers: MC.map(({ answer }) => answer),
    multipleChoice: MC.filter(({ answer }, i) => choices[i] === answer).length,
    tasks: CD.map(({ solution, tests }) => ({ solution, tests })),
  }, { headers: { 'Cache-Control': 'no-store' } });
}

import Exam from './exam';
import { CD, MC } from './data';

export default function Page() {
  const questions = MC.map(({ prompt, code, options }) => ({ prompt, code, options }));
  const tasks = CD.map(({ title, prompt, input, output, constraints, samples }) => ({
    title, prompt, input, output, constraints, samples,
  }));

  return <Exam questions={questions} tasks={tasks} />;
}

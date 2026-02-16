import type { CohortResponse } from '../../services/cohort-services';
import Paper from '../Paper';

interface CohortCardProps {
  data: CohortResponse;
}
export default function CohortCard({ data }: CohortCardProps) {

  return (
    <Paper className="flex flex-col gap-sm p-lg">
    <article >
      <h2 className="text-md font-bold text-nology-purple">
        {data.name}
      </h2>
      <p className="flex gap-xs text-xs text-charcoal-blue mt-2"><i className="fa-solid fa-calendar-days text-nology-purple"></i>
      {new Date(data.startDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}{" "}
      -{" "}
      {new Date(data.endDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}</p>
    </article>
    </Paper>
  );
}

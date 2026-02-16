import type { CohortResponse } from '../../services/cohort-services';
import CohortCard from '../CohortCard/CohortCard';

interface CohortListProps {
  cohorts: CohortResponse[];
}
export default function CohortList({ cohorts }: CohortListProps) {

  return (
    <>
    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-xs">
         
      {cohorts.map((cohort) => (
        <CohortCard key={cohort.id} data={cohort} />
      ))}
  
    </section>
   
     </>
  );
}

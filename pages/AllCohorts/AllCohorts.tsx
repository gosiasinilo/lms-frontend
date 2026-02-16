import { useEffect, useState } from "react";
import { getCohorts, type CohortResponse } from "../../services/cohort-services";
import { useAuth } from "../../context/auth/use-auth";
import type { HttpClient } from "../../utils/http-client";
import CohortList from "../../components/CohortList/CohortList";
import Button from "../../components/Button/Button";

export default function AllCohorts() {
  const [cohorts, setCohorts] = useState<CohortResponse[]>([]);
  const { httpClient } = useAuth();

  useEffect(() => {
    getCohorts(httpClient as HttpClient)
        .then((res) => setCohorts(res))
        .catch((e) => console.error(e));
  }, [httpClient]);

  return (

    <div className="px-12 flex flex-col gap-lg ">
         <div className="flex flex-wrap justify-between items-center">
      <h1 className="text-3xl font-bold text-nology-purple pr-5">Cohorts</h1>
      <Button variant="primary" className="w-auto p-5">
    Add new cohort
  </Button>
      </div>
      {cohorts.length === 0 ? <p>No cohorts available</p> : (
      <div>
          <CohortList cohorts={cohorts} />
        </div>
      )}
    </div>
  );
}
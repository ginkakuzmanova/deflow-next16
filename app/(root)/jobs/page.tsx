import JobCard from "@/components/cards/JobCard";
import JobsFilter from "@/components/filters/JobFilter";
import Pagination from "@/components/Pagination";
import { fetchCountries, fetchJobs, fetchLocation } from "@/lib/actions/job.action";

const sampleJobs = [
  {
    id: "sample-frontend-engineer",
    job_title: "Frontend Engineer",
    job_description: "Build accessible React interfaces and improve the performance of a Next.js application.",
    job_employment_type: "Full-time",
    job_city: "Sofia, Bulgaria",
  },
  {
    id: "sample-backend-engineer",
    job_title: "Backend Engineer",
    job_description: "Develop TypeScript APIs and improve the reliability of MongoDB queries and background jobs.",
    job_employment_type: "Full-time",
    job_city: "Berlin, Germany",
  },
] satisfies Job[];

const FindJobs = async ({ searchParams }: RouteParams) => {
  const { query, location, page } = await searchParams;
  const userLocation = await fetchLocation();

  const jobs = await fetchJobs({
    query: `${query}, ${location}` || `Software Engineer in ${userLocation}`,
    page: page ?? 1,
  });

  const countries = await fetchCountries();
  const parsedPage = parseInt(page ?? 1);
  const showSampleJobs = !jobs && !location && parsedPage === 1;

  return (
    <>
      <h1 className="h1-bold text-dark100_light900">Jobs</h1>

      <div className="flex">
        <JobsFilter countriesList={countries} />
      </div>

      {showSampleJobs && (
        <section aria-labelledby="sample-jobs-heading" className="mt-11 flex flex-col gap-6">
          <h2 id="sample-jobs-heading" className="h3-semibold text-dark100_light900">
            Sample positions
          </h2>
          {sampleJobs.map((job) => (
            <JobCard key={job.id} job={job} showApplyLink={false} />
          ))}
        </section>
      )}

      <section className="light-border mt-11 mb-9 flex flex-col gap-9 border-b pb-9">
        {jobs?.length > 0 ? (
          jobs?.filter((job: Job) => job.job_title).map((job: Job) => <JobCard key={job.id} job={job} />)
        ) : sampleJobs.length == 0 ? (
          <div className="paragraph-regular text-dark200_light800 w-full text-center">
            Oops! We couldn&apos;t find any jobs at the moment. Please try again later
          </div>
        ) : null}
      </section>

      {jobs?.length > 0 && <Pagination page={parsedPage} isNext={jobs?.length === 10} />}
    </>
  );
};

export default FindJobs;

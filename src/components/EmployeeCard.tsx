interface EmployeeCardProps {
  results: {
    name: {
      first: string;
      last: string;
    };
    email: string;
    picture: {
      medium: string;
    };
  };
}

function EmployeeCard({ results }: EmployeeCardProps) {
  return (
    <figure className="DisplayEmployee">
      <img src={results.picture.medium} alt={results.name.first} />
      <figcaption>
        <strong>
          {results.name.first} {results.name.last}
        </strong>
        {results.email}
      </figcaption>
    </figure>
  );
}

export default EmployeeCard;

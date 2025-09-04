type props = {
  question: string;
};

export default function FAQ(props: props) {
  return (
    <div className="col-span-12 p-8 bg-green-dark rounded-sm text-center">
      <span className="text-white font-bold text-2xl text-center">
        {props.question}
      </span>
    </div>
  );
}

type Props = {
  eyebrow: string;
  title: string;
};

function SectionHeader({
  eyebrow,
  title,
}: Props) {

  return (

    <div className="mb-8">

      <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">

        {eyebrow}

      </p>

      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">

        {title}

      </h2>
    </div>
  );
}

export default SectionHeader;
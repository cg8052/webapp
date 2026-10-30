create table if not exists public_spins (
  id bigserial primary key,
  wheel text not null,
  face text not null,
  created_at timestamptz not null default now()
);

create index if not exists public_spins_created_at_idx on public_spins (created_at desc);

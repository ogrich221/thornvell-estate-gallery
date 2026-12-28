import { STATES, TYPE_GROUPS, type TypeGroup } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function LocationOptions() {
  const { t } = useI18n();
  return (
    <>
      <option value="">{t.search.anyLocation}</option>
      {STATES.map(({ state, cities }) => (
        <optgroup key={state} label={state}>
          {cities.length > 1 && <option value={state}>{state}</option>}
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </optgroup>
      ))}
    </>
  );
}

export function TypeOptions() {
  const { t } = useI18n();
  return (
    <>
      <option value="">{t.search.anyType}</option>
      {(Object.keys(TYPE_GROUPS) as TypeGroup[]).map((g) => (
        <optgroup key={g} label={t.typeGroups[g]}>
          <option value={g}>{t.typeGroups[g]}</option>
          {TYPE_GROUPS[g].map((x) => <option key={x} value={x}>{t.types[x]}</option>)}
        </optgroup>
      ))}
    </>
  );
}

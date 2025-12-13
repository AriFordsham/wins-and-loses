import type { SupabaseClient } from "@supabase/supabase-js";

import "./scss/styles.scss";

function Checkin({ supabase }: { supabase: SupabaseClient }) {
  function handleSubmit(formData: FormData) {
    supabase.functions.invoke("checkin", { body: formData });
  }

  return (
    <>
      <form action={handleSubmit}>
        <h1>Nickname</h1>
        <div>
          {[...Array(10)].map((_, i) => {
            const i_ = i + 1;
            return (
              <>
                <input
                  type="radio"
                  className="btn-check"
                  name="checkin"
                  id={`checkin${i_}`}
                  value={i_}
                />
                <label className="btn" htmlFor={`checkin${i_}`}>
                  {i_}
                </label>
              </>
            );
          })}
        </div>
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id="winsBox"
            placeholder="ph"
            name="wins"
          />
          <label htmlFor="winsBox">Wins</label>
        </div>
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id="losesBox"
            placeholder="ph"
            name="loses"
          />
          <label htmlFor="losesBox">Loses</label>
        </div>
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id="commitmentBox"
            placeholder="ph"
            name="commitment"
          />
          <label htmlFor="commitmentBox">Commitment</label>
        </div>
        <button type="submit" className="btn btn-primary">
          Check In
        </button>
      </form>
    </>
  );
}

export default Checkin;

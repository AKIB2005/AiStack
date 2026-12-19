"use client";

import Scorecard from "@/registry/aistack/anim/team-score-card";

const homeTeam = {
  name: "Harbor FC",
  logo: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20d%3D%22M32%202%2058%2012v20c0%2016-12%2026-26%2030C18%2058%206%2048%206%2032V12Z%22%20fill%3D%22%23dc2626%22/%3E%3Cpath%20d%3D%22M32%2010%2050%2017v15c0%2011-8%2019-18%2022-10-3-18-11-18-22V17Z%22%20fill%3D%22%23fff%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2241%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22700%22%20fill%3D%22%23dc2626%22%3EH%3C/text%3E%3C/svg%3E",
};

const awayTeam = {
  name: "Northside",
  logo: "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cpath%20d%3D%22M32%202%2058%2012v20c0%2016-12%2026-26%2030C18%2058%206%2048%206%2032V12Z%22%20fill%3D%22%230369a1%22/%3E%3Cpath%20d%3D%22M32%2010%2050%2017v15c0%2011-8%2019-18%2022-10-3-18-11-18-22V17Z%22%20fill%3D%22%23e0f2fe%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2241%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22700%22%20fill%3D%22%230369a1%22%3EN%3C/text%3E%3C/svg%3E",
};

export default function TeamScoreCardDemo() {
  return (
    <Scorecard
      homeTeam={homeTeam}
      awayTeam={awayTeam}
      homeScore={1}
      awayScore={2}
      matchTime="2nd Half - 70'"
      scorer="Foden"
    />
  );
}

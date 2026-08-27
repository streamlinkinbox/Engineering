#!/usr/bin/env python3
import json

# Tracks generator
tracks = []

def make_track(tid, title, icon, badge, desc, capstone_title, capstone_scen, capstone_metrics, capstone_controls, lesson_defs):
    track_lessons = []
    for i, item in enumerate(lesson_defs, 1):
        ltitle = item[0]
        ltopic = item[1]
        lsum = item[2]
        lscen = item[3]
        lintuition = item[4]
        lnot = item[5]
        lform = item[6]
        lsim = item[7]
        lctrls = item[8]
        lprobs = item[9]
        lid = f"{tid}-{i:02d}"
        track_lessons.append({
            "id": lid,
            "trackId": tid,
            "trackTitle": title,
            "trackIcon": icon,
            "title": f"{i}. {ltitle}",
            "topic": ltopic,
            "summary": lsum,
            "scenario": lscen,
            "intuition": lintuition,
            "notation": lnot,
            "formulas": lform,
            "simType": lsim,
            "controls": lctrls,
            "problems": lprobs
        })
    return {
        "id": tid,
        "title": title,
        "icon": icon,
        "badge": badge,
        "description": desc,
        "capstone": {
            "id": f"capstone-{tid}",
            "trackId": tid,
            "title": capstone_title,
            "scenario": capstone_scen,
            "targetMetrics": capstone_metrics,
            "controls": capstone_controls
        },
        "lessons": track_lessons
    }

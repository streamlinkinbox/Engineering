#!/usr/bin/env python3
import json
import tracks_aero_fluids
import tracks_electronics
import tracks_waves_quantum
import tracks_mechanisms_vehicle
import tracks_materials_civil
import tracks_ballistics_particles_math

tracks = []

# 1 & 2: Aero & Fluids
tracks.append(tracks_aero_fluids.get_aero_track())
tracks.append(tracks_aero_fluids.get_fluids_track())

# 3, 4, 5: DC Electronics, AC Electronics, Magnetism
tracks.append(tracks_electronics.get_dc_electronics_track())
tracks.append(tracks_electronics.get_ac_electronics_track())
tracks.append(tracks_electronics.get_magnetism_track())

# 6 & 7: Waves & Quantum
tracks.append(tracks_waves_quantum.get_waves_optics_track())
tracks.append(tracks_waves_quantum.get_quantum_track())

# 8 & 9: Mechanisms & Vehicle Dynamics
tracks.append(tracks_mechanisms_vehicle.get_mechanisms_track())
tracks.append(tracks_mechanisms_vehicle.get_vehicle_track())

# 10, 11, 12: Materials, Statics, Civil
tracks.append(tracks_materials_civil.get_materials_track())
tracks.append(tracks_materials_civil.get_statics_track())
tracks.append(tracks_materials_civil.get_civil_track())

# 13, 14, 15: Ballistics, Particles, Math Notation
tracks.append(tracks_ballistics_particles_math.get_ballistics_track())
tracks.append(tracks_ballistics_particles_math.get_particles_track())
tracks.append(tracks_ballistics_particles_math.get_math_notation_track())

# Build flattened list
all_lessons = []
for t in tracks:
    for l in t["lessons"]:
        all_lessons.append(l)

with open("curriculum-data.js", "w", encoding="utf-8") as f:
    f.write("// curriculum-data.js - Master Syllabus with 15 Tracks, 136 Focused Lessons & 15 Capstones\n")
    f.write("window.TRACKS_DATA = ")
    json.dump(tracks, f, indent=2, ensure_ascii=False)
    f.write(";\n\n")
    f.write("window.ALL_LESSONS_DATA = ")
    json.dump(all_lessons, f, indent=2, ensure_ascii=False)
    f.write(";\n")

print(f"Assembly Complete!")
print(f"Total Tracks: {len(tracks)}")
print(f"Total Lessons: {len(all_lessons)}")
print(f"Total Capstone Projects: {len(tracks)}")

// curriculum-data.js - Master Syllabus with 15 Tracks, 136 Focused Lessons & 15 Capstones
window.TRACKS_DATA = [
  {
    "id": "aero",
    "title": "Aerodynamics & Flight Dynamics",
    "icon": "✈️",
    "badge": "Aeronautical",
    "description": "From molecular air properties and airfoil circulation to boundary layer drag, critical stall, and drone wing sizing.",
    "capstone": {
      "id": "capstone-aero",
      "trackId": "aero",
      "title": "Capstone Project: Long-Range Autonomous Cargo Drone Wing",
      "scenario": "A logistics company requires an electric delivery drone to carry a 12 kg payload (total drone mass = 35 kg, weight W = 343.4 N) at cruise speed 28 m/s with stall speed <= 18 m/s and L/D >= 14. Size wingspan, chord, and aspect ratio to satisfy all constraints.",
      "targetMetrics": [
        {
          "label": "Minimum Stall Speed",
          "req": "<= 18.0 m/s"
        },
        {
          "label": "Cruise Lift",
          "req": ">= 343.4 N (equals total weight)"
        },
        {
          "label": "Lift-to-Drag Ratio (L/D)",
          "req": ">= 14.0"
        },
        {
          "label": "Required Cruise Thrust",
          "req": "<= 25.0 N"
        }
      ],
      "controls": [
        {
          "id": "cap_aero_span",
          "label": "Wingspan b (m)",
          "min": 1.5,
          "max": 4.0,
          "step": 0.1,
          "val": 2.6,
          "unit": "m"
        },
        {
          "id": "cap_aero_chord",
          "label": "Mean Chord c (m)",
          "min": 0.2,
          "max": 0.6,
          "step": 0.02,
          "val": 0.35,
          "unit": "m"
        },
        {
          "id": "cap_aero_clmax",
          "label": "Airfoil Max C_L",
          "min": 1.1,
          "max": 1.7,
          "step": 0.05,
          "val": 1.45,
          "unit": ""
        }
      ]
    },
    "lessons": [
      {
        "id": "aero-01",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "1. Air Properties: Density, Altitude & Viscosity",
        "topic": "Atmospheric Physics",
        "summary": "Why density drops with elevation and temperature, and how it impacts flight.",
        "scenario": "A quadcopter flies in Durban at sea level (1.225 kg/m³), but in Johannesburg at 1,600m elevation the motors overheat and battery drains 20% faster. Air density dropped by ~18%!",
        "intuition": "Air is a compressible gas. Density ρ = P/(RT) dictates how many kilograms of air molecules your wing or propeller deflects per second. At higher altitude or temperature, fewer air molecules exist per cubic meter, requiring higher flight speed and rotor RPM to maintain lift.",
        "notation": [
          {
            "sym": "ρ",
            "name": "Rho (Air Density)",
            "meaning": "Mass per unit volume (kg/m³; sea level = 1.225 kg/m³)"
          },
          {
            "sym": "P",
            "name": "Pressure",
            "meaning": "Atmospheric pressure (Pa)"
          }
        ],
        "formulas": [
          {
            "label": "Ideal Gas Law for Air",
            "math": "ρ = \\frac{P}{R · T}",
            "desc": "R = 287.05 J/(kg·K) for air"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Airspeed v",
            "min": 10,
            "max": 60,
            "step": 2,
            "val": 25,
            "unit": "m/s"
          },
          {
            "id": "aero_aoa",
            "label": "AoA α",
            "min": 0,
            "max": 12,
            "step": 0.5,
            "val": 3,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "a1-p1",
            "title": "Problem 1: Density at High Elevation",
            "statement": "At 1,600m altitude (P = 83.5 kPa, T = 25°C = 298.15 K), calculate air density ρ.",
            "options": [
              {
                "id": "a",
                "label": "A) 0.976 kg/m³ (≈20% less dense than sea level)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 1.225 kg/m³",
                "correct": false
              }
            ],
            "solution": [
              "ρ = P / (R · T) = 83,500 / (287.05 · 298.15) = 0.9756 kg/m³ ≈ 0.976 kg/m³."
            ]
          }
        ]
      },
      {
        "id": "aero-02",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "2. Airfoil Anatomy: Camber, Chord & Thickness",
        "topic": "Airfoil Geometry",
        "summary": "How the mean camber line and leading edge radius govern aerodynamic behavior.",
        "scenario": "A 3D-printed RC airplane with a symmetrical wing (NACA 0012) produces zero lift at 0° pitch. Adding 2% camber allows it to cruise level without pitching up.",
        "intuition": "The chord line connects leading and trailing edges. The mean camber line curves between upper and lower surfaces. Cambered airfoils deflect oncoming air downward even when pointed straight ahead, producing lift at zero geometric pitch.",
        "notation": [
          {
            "sym": "c",
            "name": "Chord Length",
            "meaning": "Straight line distance from leading to trailing edge (m)"
          },
          {
            "sym": "t/c",
            "name": "Thickness Ratio",
            "meaning": "Max thickness divided by chord"
          }
        ],
        "formulas": [
          {
            "label": "NACA Camber Parabola",
            "math": "z_c(x) = \\frac{m}{p^2}(2px - x^2)",
            "desc": "Camber curve"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Airspeed",
            "min": 10,
            "max": 50,
            "step": 2,
            "val": 25,
            "unit": "m/s"
          },
          {
            "id": "aero_aoa",
            "label": "AoA α",
            "min": -4,
            "max": 12,
            "step": 0.5,
            "val": 2,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "a2-p1",
            "title": "Problem 1: Decoding NACA 2412",
            "statement": "What do the digits '2412' represent in the NACA 2412 airfoil?",
            "options": [
              {
                "id": "a",
                "label": "A) 2% max camber, at 40% chord, 12% max thickness",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 24 degrees sweep, 12m span",
                "correct": false
              }
            ],
            "solution": [
              "Digit 1 (2) = 2% max camber. Digit 2 (4) = position at 40% chord. Digits 3 & 4 (12) = 12% max thickness."
            ]
          }
        ]
      },
      {
        "id": "aero-03",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "3. Dynamic Pressure & The Universal Lift Equation",
        "topic": "Lift Mechanics",
        "summary": "Why lift scales with velocity squared (v²), and sizing wing area.",
        "scenario": "A pilot accelerates from 50 knots to 100 knots (2× speed). Lift does not double — it quadruples (4×)! Dynamic pressure q = 1/2 ρ v² rules flight.",
        "intuition": "Dynamic pressure q represents the kinetic energy density of moving air. A wing converts a fraction C_L of that pressure into vertical lifting force: L = 1/2 ρ v² S C_L. Because velocity is squared, high-speed aircraft need tiny wings while gliders need huge wings.",
        "notation": [
          {
            "sym": "q",
            "name": "Dynamic Pressure",
            "meaning": "Kinetic energy per volume: 0.5 · ρ · v² (Pa)"
          },
          {
            "sym": "L",
            "name": "Lift Force",
            "meaning": "Total upward aerodynamic force (N)"
          },
          {
            "sym": "S",
            "name": "Wing Area",
            "meaning": "Planform area (m²)"
          }
        ],
        "formulas": [
          {
            "label": "Universal Lift Equation",
            "math": "L = \\frac{1}{2} · \\rho · v^2 · S · C_L",
            "desc": "Scales quadratically with airspeed v²"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Airspeed v",
            "min": 10,
            "max": 80,
            "step": 2,
            "val": 35,
            "unit": "m/s"
          },
          {
            "id": "aero_area",
            "label": "Wing Area S",
            "min": 0.5,
            "max": 8,
            "step": 0.25,
            "val": 2.4,
            "unit": "m²"
          }
        ],
        "problems": [
          {
            "id": "a3-p1",
            "title": "Problem 1: Sizing Cruise Lift",
            "statement": "A 200 kg UAV (W = 1,962 N) flies at sea level (ρ = 1.225) at v = 30 m/s with S = 3.0 m². What lift coefficient C_L is required?",
            "options": [
              {
                "id": "a",
                "label": "A) C_L = 1.186",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) C_L = 0.350",
                "correct": false
              }
            ],
            "solution": [
              "q = 0.5 · 1.225 · (30)² = 551.25 Pa. C_L = L / (q · S) = 1,962 / (551.25 · 3.0) = 1.186."
            ]
          }
        ]
      },
      {
        "id": "aero-04",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "4. Downwash & Momentum Deflection (Newton's 3rd Law)",
        "topic": "Lift Physical Mechanism",
        "summary": "How wings deflect thousands of kilograms of air downward to stay aloft.",
        "scenario": "A low-flying Boeing 777 visibly flattens runway grass. Wings do not float on magic; they fling tons of air downwards every second by Newton's Third Law (F = dp/dt).",
        "intuition": "Bernoulli's pressure reduction above the wing and Newton's downwash reaction are the exact same physics. Deflecting oncoming air downward at velocity w imparts downward momentum. The upward reactive force on the wing is L = ṁ · w.",
        "notation": [
          {
            "sym": "w",
            "name": "Downwash Velocity",
            "meaning": "Downward velocity imparted to air (m/s)"
          },
          {
            "sym": "ṁ",
            "name": "Mass Flow Rate",
            "meaning": "Kilograms of air deflected per second (kg/s)"
          }
        ],
        "formulas": [
          {
            "label": "Momentum Lift Relation",
            "math": "L = \\dot{m} · w",
            "desc": "Mass flow rate times downwash velocity"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Airspeed v",
            "min": 15,
            "max": 60,
            "step": 2,
            "val": 30,
            "unit": "m/s"
          },
          {
            "id": "aero_aoa",
            "label": "AoA α",
            "min": 2,
            "max": 14,
            "step": 1,
            "val": 8,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "a4-p1",
            "title": "Problem 1: Air Mass Deflected",
            "statement": "An airliner of mass 70,000 kg (W = 686,700 N) cruises at 240 m/s with downwash w = 4.5 m/s. How much air is deflected downward each second?",
            "options": [
              {
                "id": "a",
                "label": "A) 152,600 kg/s (over 150 metric tons/sec!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 700 kg/s",
                "correct": false
              }
            ],
            "solution": [
              "ṁ = L / w = 686,700 N / 4.5 m/s = 152,600 kg/s."
            ]
          }
        ]
      },
      {
        "id": "aero-05",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "5. Lift Coefficient Slope: The 2π Rule",
        "topic": "Thin Airfoil Theory",
        "summary": "Thin airfoil theory derivation of dC_L/dα ≈ 0.11 per degree.",
        "scenario": "In wind tunnel testing, almost all streamlined airfoils show the exact same lift slope: dC_L/dα ≈ 2π per radian. Every degree of pitch adds roughly 0.11 to C_L.",
        "intuition": "In potential flow theory, circulation around a thin flat plate or camber line generates a lift slope of exactly 2π rad⁻¹. Since 1 radian = 57.3°, 2π / 57.3 ≈ 0.1097 ≈ 0.11 per degree up to stall.",
        "notation": [
          {
            "sym": "a_0",
            "name": "Lift Curve Slope",
            "meaning": "dC_L / dα (≈ 2π rad⁻¹ ≈ 0.11 deg⁻¹)"
          }
        ],
        "formulas": [
          {
            "label": "Linear Lift Slope",
            "math": "C_L(\\alpha) = a_0 · (\\alpha - \\alpha_0)",
            "desc": "Valid up to stall angle"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_aoa",
            "label": "AoA α (°)",
            "min": -4,
            "max": 14,
            "step": 0.5,
            "val": 5,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "a5-p1",
            "title": "Problem 1: Predicting Lift at 6° AoA",
            "statement": "An airfoil with α_0 = -2° and slope 0.105/deg is pitched to α = 6°. What is C_L?",
            "options": [
              {
                "id": "a",
                "label": "A) C_L = 0.84",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) C_L = 0.42",
                "correct": false
              }
            ],
            "solution": [
              "C_L = 0.105 · (6 - (-2)) = 0.105 · 8 = 0.84."
            ]
          }
        ]
      },
      {
        "id": "aero-06",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "6. The Boundary Layer & Reynolds Number",
        "topic": "Viscous Aerodynamics",
        "summary": "Laminar vs turbulent boundary layer transition and why golf balls have dimples.",
        "scenario": "Dimples on a golf ball trip the boundary layer into turbulent flow, which delays separation and cuts pressure drag in half, doubling flight distance!",
        "intuition": "Air directly touching the wing has zero velocity (no-slip condition). The boundary layer is the thin region where speed transitions up to freestream. Reynolds number Re = (ρ v x)/μ determines whether this layer remains smooth laminar (low friction, easily separates) or turbulent (higher friction, resists separation).",
        "notation": [
          {
            "sym": "Re",
            "name": "Reynolds Number",
            "meaning": "Inertial / viscous forces: Re = (ρ v x) / μ"
          }
        ],
        "formulas": [
          {
            "label": "Reynolds Number",
            "math": "Re = \\frac{\\rho · v · c}{\\mu}",
            "desc": "Governs boundary layer state"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Airspeed v",
            "min": 5,
            "max": 60,
            "step": 5,
            "val": 25,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "a6-p1",
            "title": "Problem 1: UAV Reynolds Number",
            "statement": "A drone flies at 20 m/s with chord c = 0.3m (ρ = 1.225, μ = 1.81e-5). What is Re?",
            "options": [
              {
                "id": "a",
                "label": "A) Re ≈ 406,000",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Re ≈ 40,000",
                "correct": false
              }
            ],
            "solution": [
              "Re = (1.225 · 20 · 0.3) / 1.81e-5 = 7.35 / 1.81e-5 = 406,077 ≈ 406k."
            ]
          }
        ]
      },
      {
        "id": "aero-07",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "7. Skin Friction Drag vs Form (Pressure) Drag",
        "topic": "Parasite Drag",
        "summary": "The fundamental trade-off between surface shear and wake pressure deficits.",
        "scenario": "A flat plate perpendicular to flow has 10× more drag than a streamlined teardrop of identical thickness. Streamlining eliminates form drag, leaving only skin friction.",
        "intuition": "Total parasitic drag C_{D,0} is the sum of skin friction (viscous shear on wetted area) and form drag (suction vacuum behind bluff bodies caused by flow separation).",
        "notation": [
          {
            "sym": "C_{D,0}",
            "name": "Parasite Drag Coeff",
            "meaning": "Zero-lift drag factor"
          }
        ],
        "formulas": [
          {
            "label": "Parasite Drag Equation",
            "math": "D_0 = \\frac{1}{2} · \\rho · v^2 · S · C_{D,0}",
            "desc": "Scales with v²"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Speed v",
            "min": 10,
            "max": 70,
            "step": 2,
            "val": 35,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "a7-p1",
            "title": "Problem 1: Parasite Drag Quadrupling",
            "statement": "When an airplane accelerates from 40 m/s to 80 m/s, what happens to parasite drag?",
            "options": [
              {
                "id": "a",
                "label": "A) Increases by 4× (velocity squared)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Doubles",
                "correct": false
              }
            ],
            "solution": [
              "Because D_0 ∝ v², (80/40)² = 2² = 4. Drag quadruples!"
            ]
          }
        ]
      },
      {
        "id": "aero-08",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "8. Induced Drag & Aspect Ratio (Wingtip Vortices)",
        "topic": "3D Wing Aerodynamics",
        "summary": "Why gliders have long skinny wings and induced drag scales with 1/AR.",
        "scenario": "High pressure beneath a 3D wing leaks around the tips into low pressure on top, creating swirling wingtip vortices that tilt lift backward, creating Induced Drag.",
        "intuition": "Induced drag coefficient C_{D,i} = C_L² / (π e AR). Higher Aspect Ratio (AR = b² / S) minimizes wingtip area, dramatically reducing induced drag at slow flight speeds.",
        "notation": [
          {
            "sym": "AR",
            "name": "Aspect Ratio",
            "meaning": "Wingspan squared divided by area: AR = b² / S"
          },
          {
            "sym": "C_{D,i}",
            "name": "Induced Drag Coeff",
            "meaning": "Drag penalty of producing lift"
          }
        ],
        "formulas": [
          {
            "label": "Induced Drag Equation",
            "math": "C_{D,i} = \\frac{C_L^2}{\\pi · e · AR}",
            "desc": "Inversely proportional to Aspect Ratio AR"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Airspeed v",
            "min": 15,
            "max": 60,
            "step": 2,
            "val": 30,
            "unit": "m/s"
          },
          {
            "id": "aero_aoa",
            "label": "AoA α",
            "min": 2,
            "max": 12,
            "step": 1,
            "val": 6,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "a8-p1",
            "title": "Problem 1: Doubling Aspect Ratio",
            "statement": "If a wing's Aspect Ratio is increased from 5 to 10 at constant lift C_L, induced drag:",
            "options": [
              {
                "id": "a",
                "label": "A) Drops by 50% (halved!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Drops by 10%",
                "correct": false
              }
            ],
            "solution": [
              "C_{D,i} is inversely proportional to AR. Doubling AR cuts induced drag by 50%."
            ]
          }
        ]
      },
      {
        "id": "aero-09",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "9. Aerodynamic Stall: Critical Angle of Attack",
        "topic": "Flight Envelopes",
        "summary": "Why wings stall at a fixed angle (not a fixed airspeed), and recovery dynamics.",
        "scenario": "A pilot climbing away from trees pulls the stick back too far. The wing exceeds critical angle α_{crit} (~16°), flow separates, lift plummets, and the plane stalls.",
        "intuition": "Adverse pressure gradient forces the sluggish boundary layer to detach from the upper surface. Beyond α_{crit}, lift abruptly drops and drag spikes exponentially.",
        "notation": [
          {
            "sym": "α_{crit}",
            "name": "Critical Stall Angle",
            "meaning": "Angle where peak C_{L,max} occurs"
          },
          {
            "sym": "v_{stall}",
            "name": "Stall Speed",
            "meaning": "Minimum speed: v_s = √((2W)/(ρ S C_{L,max}))"
          }
        ],
        "formulas": [
          {
            "label": "Stall Speed Equation",
            "math": "v_{stall} = \\sqrt{\\frac{2 · W}{\\rho · S · C_{L,max}}}",
            "desc": "Higher weight or high altitude increases stall speed"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_aoa",
            "label": "AoA α (°)",
            "min": 0,
            "max": 24,
            "step": 0.5,
            "val": 17,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "a9-p1",
            "title": "Problem 1: Drone Stall Speed",
            "statement": "A 150 kg drone (W = 1,471.5 N) has S = 2.5 m² and C_{L,max} = 1.40 at sea level (ρ = 1.225). What is stall speed?",
            "options": [
              {
                "id": "a",
                "label": "A) 26.2 m/s (94.3 km/h)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 14.5 m/s",
                "correct": false
              }
            ],
            "solution": [
              "v_stall = √[ (2 · 1,471.5) / (1.225 · 2.5 · 1.40) ] = √(2,943 / 4.2875) = 26.20 m/s."
            ]
          }
        ]
      },
      {
        "id": "aero-10",
        "trackId": "aero",
        "trackTitle": "Aerodynamics & Flight Dynamics",
        "trackIcon": "✈️",
        "title": "10. Glide Ratio, (L/D)_max & Power Required Curve",
        "topic": "Aircraft Performance",
        "summary": "Finding best glide speed where parasite drag equals induced drag.",
        "scenario": "An aircraft suffers engine failure at 3,000m. How far can it glide? Distance = Altitude × (L/D). If L/D = 15, it glides 45 km to safety!",
        "intuition": "Peak L/D occurs at the exact airspeed where Parasitic Drag equals Induced Drag (D_0 = D_i). Flying faster increases parasitic drag; flying slower increases induced drag.",
        "notation": [
          {
            "sym": "L/D",
            "name": "Lift-to-Drag Ratio",
            "meaning": "Aerodynamic efficiency ratio"
          },
          {
            "sym": "v_{bg}",
            "name": "Best Glide Speed",
            "meaning": "Speed of minimum drag"
          }
        ],
        "formulas": [
          {
            "label": "Max L/D Ratio",
            "math": "(L/D)_{max} = \\frac{1}{2}\\sqrt{\\frac{\\pi · e · AR}{C_{D,0}}}",
            "desc": "Maximum aerodynamic efficiency"
          }
        ],
        "simType": "airfoil_tunnel",
        "controls": [
          {
            "id": "aero_speed",
            "label": "Airspeed v",
            "min": 15,
            "max": 70,
            "step": 2,
            "val": 35,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "a10-p1",
            "title": "Problem 1: Max Gliding Range",
            "statement": "A glider at 2,000m altitude has (L/D)_max = 25. What is its maximum glide range?",
            "options": [
              {
                "id": "a",
                "label": "A) 50.0 km (2,000m · 25)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 25.0 km",
                "correct": false
              }
            ],
            "solution": [
              "Distance = Altitude · (L/D) = 2,000 m · 25 = 50,000 m = 50.0 km."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "fluids",
    "title": "Fluid Mechanics & Hydraulics",
    "icon": "💧",
    "badge": "Hydraulics",
    "description": "Hydrostatics, continuity, Bernoulli with head loss, Darcy-Weisbach friction, and pump curves.",
    "capstone": {
      "id": "capstone-fluids",
      "trackId": "fluids",
      "title": "Capstone Project: High-Rise Water Pumping & Distribution System",
      "scenario": "Design a multi-stage centrifugal pump system to deliver 50 L/s of water to a 120m skyscraper rooftop tank while overcoming pipe friction and avoiding cavitation (NPSH margin >= 2.0m).",
      "targetMetrics": [
        {
          "label": "Delivery Flow Rate",
          "req": ">= 50.0 L/s"
        },
        {
          "label": "Total Dynamic Head",
          "req": ">= 135.0 m"
        },
        {
          "label": "Pump Efficiency",
          "req": ">= 75.0%"
        },
        {
          "label": "NPSH Cavitation Margin",
          "req": ">= 2.0 m"
        }
      ],
      "controls": [
        {
          "id": "cap_fluids_diam",
          "label": "Pipe Diameter D (mm)",
          "min": 100,
          "max": 300,
          "step": 10,
          "val": 150,
          "unit": "mm"
        },
        {
          "id": "cap_fluids_power",
          "label": "Motor Power (kW)",
          "min": 45,
          "max": 120,
          "step": 5,
          "val": 90,
          "unit": "kW"
        },
        {
          "id": "cap_fluids_impeller",
          "label": "Impeller Diam (mm)",
          "min": 200,
          "max": 400,
          "step": 10,
          "val": 310,
          "unit": "mm"
        }
      ]
    },
    "lessons": [
      {
        "id": "fluids-01",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "1. Hydrostatics & Pressure Head (P = ρgh)",
        "topic": "Hydrostatics",
        "summary": "Pressure increases linearly with liquid depth.",
        "scenario": "Divers and submarine hulls experience 1 extra atmosphere of pressure every 10 meters of depth.",
        "intuition": "Liquid molecules are pulled down by gravity, squeezing the layers below. Pressure head h = P/(ρg) represents hydrostatic fluid column height.",
        "notation": [
          {
            "sym": "P",
            "name": "Hydrostatic Pressure",
            "meaning": "P = ρ · g · h (Pa)"
          },
          {
            "sym": "h",
            "name": "Pressure Head",
            "meaning": "Liquid height equivalent (m)"
          }
        ],
        "formulas": [
          {
            "label": "Hydrostatic Pressure Law",
            "math": "P = P_0 + \\rho · g · h",
            "desc": "Linear increase with depth"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_elevation",
            "label": "Water Depth (m)",
            "min": 1,
            "max": 100,
            "step": 5,
            "val": 25,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "f1-p1",
            "title": "Problem 1: Pressure at 25m Depth",
            "statement": "At 25m depth in water (ρ = 1000 kg/m³, g = 9.81), what is gauge pressure?",
            "options": [
              {
                "id": "a",
                "label": "A) 245.25 kPa (2.45 bar)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 25.0 kPa",
                "correct": false
              }
            ],
            "solution": [
              "P = ρgh = 1000 · 9.81 · 25 = 245,250 Pa = 245.25 kPa."
            ]
          }
        ]
      },
      {
        "id": "fluids-02",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "2. U-Tube Manometers & Differential Pressure",
        "topic": "Pressure Measurement",
        "summary": "Using liquid columns to measure tiny differential pressure drops.",
        "scenario": "HVAC filters use inclined liquid manometers to detect clogged dust filters across cleanrooms.",
        "intuition": "Differential pressure ΔP balances against liquid column displacement Δh: ΔP = (ρ_m - ρ) g Δh.",
        "notation": [
          {
            "sym": "Δh",
            "name": "Column Deflection",
            "meaning": "Liquid height difference in U-tube (m)"
          }
        ],
        "formulas": [
          {
            "label": "Manometer Equation",
            "math": "\\Delta P = \\rho_m · g · \\Delta h",
            "desc": "Pressure drop from column height"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_elevation",
            "label": "Manometer Height Δh (mm)",
            "min": 10,
            "max": 200,
            "step": 5,
            "val": 50,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "f2-p1",
            "title": "Problem 1: Mercury Manometer Reading",
            "statement": "A mercury manometer (ρ = 13,600 kg/m³) deflects by Δh = 50 mm. What is ΔP?",
            "options": [
              {
                "id": "a",
                "label": "A) 6.67 kPa",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 1.36 kPa",
                "correct": false
              }
            ],
            "solution": [
              "ΔP = 13600 · 9.81 · 0.050 = 6,670.8 Pa = 6.67 kPa."
            ]
          }
        ]
      },
      {
        "id": "fluids-03",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "3. Continuity Equation & Venturi Effect (Q = A·v)",
        "topic": "Mass Conservation",
        "summary": "Fluid accelerates when pipe cross-section narrows.",
        "scenario": "A paint spray gun or carburetor uses a constricted throat to generate suction vacuum.",
        "intuition": "Because liquids are incompressible, volume flow rate Q = A · v is constant everywhere in a closed pipe. Halving pipe diameter quadruples flow velocity (v ∝ 1/d²).",
        "notation": [
          {
            "sym": "Q",
            "name": "Flow Rate",
            "meaning": "Volume per second (m³/s)"
          },
          {
            "sym": "A",
            "name": "Cross-Section Area",
            "meaning": "π · d² / 4 (m²)"
          }
        ],
        "formulas": [
          {
            "label": "Continuity Equation",
            "math": "Q = A_1 · v_1 = A_2 · v_2",
            "desc": "Mass conservation in pipes"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_diameter",
            "label": "Pipe Diameter D (m)",
            "min": 0.05,
            "max": 0.4,
            "step": 0.01,
            "val": 0.15,
            "unit": "m"
          },
          {
            "id": "fluid_flow",
            "label": "Flow Q (L/s)",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": "L/s"
          }
        ],
        "problems": [
          {
            "id": "f3-p1",
            "title": "Problem 1: Velocity in a Nozzle Neck",
            "statement": "Water flows at 2.0 m/s in a 100mm pipe. It narrows to 50mm. What is the throat velocity?",
            "options": [
              {
                "id": "a",
                "label": "A) 8.0 m/s (4× faster due to diameter squared!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 4.0 m/s",
                "correct": false
              }
            ],
            "solution": [
              "v2 = v1 · (d1/d2)² = 2.0 · (100/50)² = 2.0 · 4 = 8.0 m/s."
            ]
          }
        ]
      },
      {
        "id": "fluids-04",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "4. Bernoulli's Principle: Conservation of Fluid Energy",
        "topic": "Energy Conservation",
        "summary": "Pressure drops where fluid velocity increases along a streamline.",
        "scenario": "High storm winds tearing roofs off houses because fast wind creates a low-pressure suction zone above the roof.",
        "intuition": "Along a frictionless streamline, total mechanical energy is constant: P/ρg + v²/2g + z = constant (Pressure Head + Velocity Head + Elevation Head).",
        "notation": [
          {
            "sym": "v²/2g",
            "name": "Velocity Head",
            "meaning": "Kinetic energy expressed as fluid height (m)"
          }
        ],
        "formulas": [
          {
            "label": "Bernoulli Equation",
            "math": "\\frac{P_1}{\\rho g} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{v_2^2}{2g} + z_2",
            "desc": "Constant total head"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_diameter",
            "label": "Diameter (m)",
            "min": 0.05,
            "max": 0.3,
            "step": 0.01,
            "val": 0.1,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "f4-p1",
            "title": "Problem 1: Venturi Pressure Drop",
            "statement": "In horizontal pipe flow, water velocity increases from 2.0 m/s to 6.0 m/s. What is static pressure drop ΔP?",
            "options": [
              {
                "id": "a",
                "label": "A) 16.0 kPa drop",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 32.0 kPa",
                "correct": false
              }
            ],
            "solution": [
              "ΔP = 0.5 · ρ · (v2² - v1²) = 0.5 · 1000 · (36 - 4) = 16,000 Pa = 16.0 kPa."
            ]
          }
        ]
      },
      {
        "id": "fluids-05",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "5. Dynamic vs Kinematic Viscosity (μ and ν)",
        "topic": "Viscous Shear",
        "summary": "Why honey resists flowing compared to water, and kinematic viscosity ν = μ/ρ.",
        "scenario": "Automotive engine motor oils graded by viscosity (e.g. 0W-20 vs 20W-50) across operating temperatures.",
        "intuition": "Dynamic viscosity μ measures internal fluid shear resistance (Pa·s). Kinematic viscosity ν = μ/ρ normalizes by fluid density (m²/s or centistokes).",
        "notation": [
          {
            "sym": "μ",
            "name": "Dynamic Viscosity",
            "meaning": "Shear stress / velocity gradient (Pa·s)"
          },
          {
            "sym": "ν",
            "name": "Kinematic Viscosity",
            "meaning": "ν = μ / ρ (m²/s)"
          }
        ],
        "formulas": [
          {
            "label": "Kinematic Viscosity Relation",
            "math": "\\nu = \\frac{\\mu}{\\rho}",
            "desc": "Diffusion rate of fluid momentum"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_diameter",
            "label": "Diameter (m)",
            "min": 0.05,
            "max": 0.3,
            "step": 0.01,
            "val": 0.12,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "f5-p1",
            "title": "Problem 1: Water Kinematic Viscosity",
            "statement": "Water has μ = 1.0 × 10⁻³ Pa·s and ρ = 1,000 kg/m³. What is kinematic viscosity ν?",
            "options": [
              {
                "id": "a",
                "label": "A) 1.0 × 10⁻⁶ m²/s (1.0 cSt)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 1.0 m²/s",
                "correct": false
              }
            ],
            "solution": [
              "ν = 1.0e-3 / 1000 = 1.0e-6 m²/s."
            ]
          }
        ]
      },
      {
        "id": "fluids-06",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "6. Laminar vs Turbulent Pipe Flow (Reynolds Number)",
        "topic": "Flow Regimes",
        "summary": "Smooth parallel streamlines (Re < 2300) vs chaotic turbulent mixing (Re > 4000).",
        "scenario": "Quiet blood flow in healthy smooth arteries vs noisy turbulent murmurs through constricted valves.",
        "intuition": "Reynolds number Re = v D / ν balances inertial momentum against viscous damping. Above Re ≈ 2,300, laminar flow destabilizes into turbulent eddies, multiplying wall friction.",
        "notation": [
          {
            "sym": "Re",
            "name": "Reynolds Number",
            "meaning": "Re = v D / ν (dimensionless)"
          }
        ],
        "formulas": [
          {
            "label": "Pipe Reynolds Number",
            "math": "Re = \\frac{v · D}{\\nu} = \\frac{\\rho · v · D}{\\mu}",
            "desc": "Critical transition at Re ≈ 2,300"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_flow",
            "label": "Flow Rate Q (L/s)",
            "min": 5,
            "max": 80,
            "step": 5,
            "val": 30,
            "unit": "L/s"
          }
        ],
        "problems": [
          {
            "id": "f6-p1",
            "title": "Problem 1: Classifying Flow Regime",
            "statement": "Water flows at 1.5 m/s in a 50mm pipe (ν = 1.0e-6 m²/s). What is the flow regime?",
            "options": [
              {
                "id": "a",
                "label": "A) Re = 75,000 (Fully turbulent!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Re = 1,500 (Laminar)",
                "correct": false
              }
            ],
            "solution": [
              "Re = 1.5 · 0.050 / 1.0e-6 = 75,000. Re > 4000, so flow is highly turbulent."
            ]
          }
        ]
      },
      {
        "id": "fluids-07",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "7. Darcy-Weisbach Equation & Moody Friction Factor",
        "topic": "Friction Head Loss",
        "summary": "Calculating friction loss along straight pipe runs.",
        "scenario": "Why long-distance oil pipelines require booster pumping stations every 80 km to restore lost pressure.",
        "intuition": "Friction head loss h_f = f (L/D) (v²/2g). The Darcy friction factor f depends on Reynolds number and pipe roughness ratio ε/D, determined from the Moody diagram.",
        "notation": [
          {
            "sym": "h_f",
            "name": "Friction Head Loss",
            "meaning": "Energy lost to wall shear in meters (m)"
          },
          {
            "sym": "f",
            "name": "Darcy Friction Factor",
            "meaning": "Dimensionless resistance coefficient"
          }
        ],
        "formulas": [
          {
            "label": "Darcy-Weisbach Equation",
            "math": "h_f = f · \\frac{L}{D} · \\frac{v^2}{2g}",
            "desc": "Head loss scales with length and v²"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_length",
            "label": "Pipe Length L (m)",
            "min": 50,
            "max": 500,
            "step": 25,
            "val": 150,
            "unit": "m"
          },
          {
            "id": "fluid_diameter",
            "label": "Diameter D (m)",
            "min": 0.05,
            "max": 0.3,
            "step": 0.01,
            "val": 0.12,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "f7-p1",
            "title": "Problem 1: Friction Loss in 100m Pipe",
            "statement": "In 100m of 100mm pipe (f = 0.02) at v = 2.0 m/s, what is friction head loss h_f?",
            "options": [
              {
                "id": "a",
                "label": "A) h_f = 4.08 meters of head",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 40.8 meters",
                "correct": false
              }
            ],
            "solution": [
              "h_f = 0.02 · (100 / 0.10) · (4.0 / 19.62) = 0.02 · 1000 · 0.2039 = 4.077 m."
            ]
          }
        ]
      },
      {
        "id": "fluids-08",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "8. Minor Losses: Valves, Tees & Bends (K Factors)",
        "topic": "Piping Components",
        "summary": "Fittings and valves often produce more resistance than the pipe itself.",
        "scenario": "A single partially closed globe valve can create as much friction head loss as 50 meters of straight pipe.",
        "intuition": "Every elbow, tee, check valve, and reducer causes flow separation. Minor loss h_m = K (v²/2g), where K is the component loss coefficient.",
        "notation": [
          {
            "sym": "K",
            "name": "Minor Loss Coefficient",
            "meaning": "Fitting loss factor (dimensionless)"
          }
        ],
        "formulas": [
          {
            "label": "Minor Head Loss Equation",
            "math": "h_m = K · \\frac{v^2}{2g}",
            "desc": "Component resistance loss"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_flow",
            "label": "Flow Q (L/s)",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 40,
            "unit": "L/s"
          }
        ],
        "problems": [
          {
            "id": "f8-p1",
            "title": "Problem 1: Valve Head Loss",
            "statement": "A valve with K = 5.0 flows water at v = 3.0 m/s. What is head loss across the valve?",
            "options": [
              {
                "id": "a",
                "label": "A) h_m = 2.29 meters",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 10.5 meters",
                "correct": false
              }
            ],
            "solution": [
              "h_m = 5.0 · (9.0 / 19.62) = 5.0 · 0.4587 = 2.293 m."
            ]
          }
        ]
      },
      {
        "id": "fluids-09",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "9. Hydraulic Grade Line (HGL) & Siphon Limits",
        "topic": "Hydraulic Profiling",
        "summary": "Why siphons break if the pipe crest exceeds 10 meters above water level.",
        "scenario": "Municipal water distribution aqueducts keeping HGL above pipe crowns to prevent negative pressure collapse.",
        "intuition": "The Hydraulic Grade Line represents piezometric head P/ρg + z. If the physical pipe rises above the HGL, static pressure drops below atmospheric. At ~10.3m vacuum, water boils into vapor, breaking the siphon.",
        "notation": [
          {
            "sym": "HGL",
            "name": "Hydraulic Grade Line",
            "meaning": "P/ρg + z (m)"
          }
        ],
        "formulas": [
          {
            "label": "Max Siphon Height",
            "math": "h_{max} \\approx \\frac{P_{atm}}{\\rho g} \\approx 10.33 \\text{ m}",
            "desc": "Theoretical barometric limit"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_elevation",
            "label": "Static Lift (m)",
            "min": 2,
            "max": 30,
            "step": 2,
            "val": 15,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "f9-p1",
            "title": "Problem 1: Can a Siphon Lift Over a 12m Hill?",
            "statement": "Can an unpowered water siphon lift water over a 12-meter hill at sea level?",
            "options": [
              {
                "id": "a",
                "label": "A) No, atmospheric pressure only supports ~10.3m of water head (cavitation occurs)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Yes, siphons have no limit",
                "correct": false
              }
            ],
            "solution": [
              "Maximum vacuum head = Patm / (ρg) = 101,325 / (1000 · 9.81) = 10.33m. Vapor lock halts flow."
            ]
          }
        ]
      },
      {
        "id": "fluids-10",
        "trackId": "fluids",
        "trackTitle": "Fluid Mechanics & Hydraulics",
        "trackIcon": "💧",
        "title": "10. Pump System Curve, Operating Point & Cavitation (NPSH)",
        "topic": "Pumping Machinery",
        "summary": "Where the pump performance curve intersects the piping system resistance curve.",
        "scenario": "An undersized suction pipe causes cavitation bubbles that implode and destroy stainless steel impellers.",
        "intuition": "A centrifugal pump produces a characteristic head curve H_p(Q). The piping system requires H_sys = Δz + K_sys Q². The system operates at the exact intersection. Net Positive Suction Head (NPSH) must exceed vapor pressure to prevent cavitation.",
        "notation": [
          {
            "sym": "NPSH",
            "name": "Net Positive Suction Head",
            "meaning": "Suction margin above vapor pressure (m)"
          }
        ],
        "formulas": [
          {
            "label": "System Head Equation",
            "math": "H_{sys} = \\Delta z + K_{sys} · Q^2",
            "desc": "Static elevation plus parabolic friction"
          }
        ],
        "simType": "pipe_hydraulics",
        "controls": [
          {
            "id": "fluid_flow",
            "label": "Flow Q (L/s)",
            "min": 10,
            "max": 120,
            "step": 5,
            "val": 60,
            "unit": "L/s"
          },
          {
            "id": "fluid_elevation",
            "label": "Elevation Lift Δz",
            "min": 5,
            "max": 40,
            "step": 5,
            "val": 20,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "f10-p1",
            "title": "Problem 1: System Curve Equilibrium",
            "statement": "If a pump generates 30m head at 20 L/s and system requires 25m, what happens?",
            "options": [
              {
                "id": "a",
                "label": "A) Flow will increase until system resistance rises to match pump head exactly",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Flow stops",
                "correct": false
              }
            ],
            "solution": [
              "The operating point naturally settles where pump head equals system head."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "electronics_dc",
    "title": "DC Electronics & Hardware Design",
    "icon": "⚡",
    "badge": "Hardware",
    "description": "Ohm's law, resistor networks, capacitor charge curves, KVL/KCL, and MOSFET switching.",
    "capstone": {
      "id": "capstone-electronics_dc",
      "trackId": "electronics_dc",
      "title": "Capstone Project: Regulated 5V/3.3V Power Distribution Board",
      "scenario": "Design an embedded power stage converting 12V automotive battery input down to clean 5V and 3.3V rails with decoupling, reverse-polarity diode protection, and a 15A MOSFET switch.",
      "targetMetrics": [
        {
          "label": "Output Ripple",
          "req": "<= 20 mV"
        },
        {
          "label": "MOSFET Heat Loss",
          "req": "<= 2.5 W"
        },
        {
          "label": "Efficiency",
          "req": ">= 88%"
        }
      ],
      "controls": [
        {
          "id": "cap_dc_curr",
          "label": "Rated Current (A)",
          "min": 5,
          "max": 25,
          "step": 1,
          "val": 15,
          "unit": "A"
        },
        {
          "id": "cap_dc_vdrop",
          "label": "LDO Headroom (V)",
          "min": 0.5,
          "max": 3.0,
          "step": 0.1,
          "val": 1.2,
          "unit": "V"
        }
      ]
    },
    "lessons": [
      {
        "id": "electronics_dc-01",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "1. Voltage, Current & Electrical Power (V=IR, P=VI)",
        "topic": "Basic Circuit Laws",
        "summary": "The hydraulic pressure and flow analogy for electric potential and charge movement.",
        "scenario": "A thin wire smokes and melts when carrying 10 Amps to a vehicle headlight because power loss P = I²R turns into destructive heat.",
        "intuition": "Voltage is electric potential difference (Joules per Coulomb). Current is charge flow rate (Coulombs per second). Resistance opposes charge flow. Power dissipated as heat is P = V · I = I² · R.",
        "notation": [
          {
            "sym": "V",
            "name": "Voltage",
            "meaning": "Electric potential difference (Volts, V)"
          },
          {
            "sym": "I",
            "name": "Current",
            "meaning": "Charge flow rate (Amperes, A)"
          },
          {
            "sym": "R",
            "name": "Resistance",
            "meaning": "Opposition to current (Ohms, Ω)"
          }
        ],
        "formulas": [
          {
            "label": "Ohm's Law",
            "math": "V = I · R",
            "desc": "Linear relation in ohmic conductors"
          },
          {
            "label": "Joule's Heating Law",
            "math": "P = V · I = I^2 · R",
            "desc": "Electrical power dissipated as thermal heat"
          }
        ],
        "simType": "rc_circuit",
        "controls": [
          {
            "id": "rc_resistance",
            "label": "Resistance R",
            "min": 1,
            "max": 100,
            "step": 1,
            "val": 24,
            "unit": "Ω"
          },
          {
            "id": "rc_vsupply",
            "label": "Voltage V",
            "min": 1,
            "max": 24,
            "step": 1,
            "val": 12,
            "unit": "V"
          }
        ],
        "problems": [
          {
            "id": "dc1-p1",
            "title": "Problem 1: Headlight Power",
            "statement": "A 12V automotive bulb draws 5.0 Amps. What is its resistance and power?",
            "options": [
              {
                "id": "a",
                "label": "A) R = 2.4 Ω; Power = 60 Watts",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) R = 60 Ω; Power = 2.4 Watts",
                "correct": false
              }
            ],
            "solution": [
              "R = V / I = 12 / 5 = 2.4 Ω; P = V · I = 12 · 5 = 60 W."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-02",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "2. Series & Parallel Resistors & Power Ratings",
        "topic": "Resistor Networks",
        "summary": "Combining resistors and choosing 1/4W vs 5W package sizes to prevent burnouts.",
        "scenario": "Using parallel resistors to split high current and avoid exceeding the thermal wattage rating of tiny SMD surface-mount resistors.",
        "intuition": "In series, currents are identical and resistances sum directly: R_eq = R1 + R2. In parallel, voltages are identical and conductances sum: 1/R_eq = 1/R1 + 1/R2.",
        "notation": [
          {
            "sym": "R_{eq}",
            "name": "Equivalent Resistance",
            "meaning": "Combined circuit resistance (Ω)"
          }
        ],
        "formulas": [
          {
            "label": "Parallel Resistor Formula",
            "math": "\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2}",
            "desc": "Equivalent resistance is always smaller than the smallest branch"
          }
        ],
        "simType": "rc_circuit",
        "controls": [
          {
            "id": "rc_resistance",
            "label": "Branch R",
            "min": 10,
            "max": 500,
            "step": 10,
            "val": 100,
            "unit": "Ω"
          }
        ],
        "problems": [
          {
            "id": "dc2-p1",
            "title": "Problem 1: Parallel Power Dissipation",
            "statement": "Two 100 Ω resistors in parallel are connected across 10V. What is total power dissipated?",
            "options": [
              {
                "id": "a",
                "label": "A) 2.0 Watts (1.0 W in each resistor)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 0.5 Watts",
                "correct": false
              }
            ],
            "solution": [
              "R_eq = 100 / 2 = 50 Ω. P_tot = V² / R_eq = 100 / 50 = 2.0 W."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-03",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "3. Capacitors: Electrostatic Energy Storage (Q = CV)",
        "topic": "Energy Storage",
        "summary": "How capacitors store electrons on dielectric-separated metal plates.",
        "scenario": "Camera xenon flash tubes charging a 330V capacitor to release 50 Joules of light in 1 millisecond.",
        "intuition": "A capacitor stores electric charge Q in an electrostatic field between conductors: Q = C · V. The stored potential energy is E = 1/2 C V².",
        "notation": [
          {
            "sym": "C",
            "name": "Capacitance",
            "meaning": "Charge storage capacity (Farads, F)"
          },
          {
            "sym": "Q",
            "name": "Electric Charge",
            "meaning": "Coulombs (C)"
          }
        ],
        "formulas": [
          {
            "label": "Capacitor Energy",
            "math": "E = \\frac{1}{2} · C · V^2",
            "desc": "Stored electrostatic energy in Joules"
          }
        ],
        "simType": "rc_circuit",
        "controls": [
          {
            "id": "rc_capacitance",
            "label": "Capacitance C",
            "min": 10,
            "max": 1000,
            "step": 50,
            "val": 470,
            "unit": "µF"
          }
        ],
        "problems": [
          {
            "id": "dc3-p1",
            "title": "Problem 1: Energy in a Flash Capacitor",
            "statement": "How much energy is stored in a 470 µF capacitor charged to 24V?",
            "options": [
              {
                "id": "a",
                "label": "A) 0.135 Joules",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 1.50 Joules",
                "correct": false
              }
            ],
            "solution": [
              "E = 0.5 · (470e-6) · (24)² = 0.5 · 470e-6 · 576 = 0.1354 J."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-04",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "4. RC Time Constant (τ = RC) & Transient Curves",
        "topic": "Transient Circuits",
        "summary": "The 63.2% rule of exponential charging curves in timing circuits.",
        "scenario": "Microcontroller hardware reset pins using a 10k resistor and 1µF capacitor to hold the chip in reset during supply power-up.",
        "intuition": "When charging through a resistor, capacitor voltage follows V(t) = V_0(1 - e^{-t/τ}). At t = 1τ, voltage reaches 63.2%. At t = 5τ, it reaches 99.3% (fully charged).",
        "notation": [
          {
            "sym": "τ",
            "name": "Tau (Time Constant)",
            "meaning": "τ = R · C in seconds (s)"
          }
        ],
        "formulas": [
          {
            "label": "Charging Equation",
            "math": "V(t) = V_0 · (1 - e^{-t / \\tau})",
            "desc": "Exponential transient response"
          }
        ],
        "simType": "rc_circuit",
        "controls": [
          {
            "id": "rc_resistance",
            "label": "Resistor R",
            "min": 1000,
            "max": 50000,
            "step": 1000,
            "val": 10000,
            "unit": "Ω"
          },
          {
            "id": "rc_capacitance",
            "label": "Capacitor C",
            "min": 1,
            "max": 100,
            "step": 5,
            "val": 100,
            "unit": "µF"
          }
        ],
        "problems": [
          {
            "id": "dc4-p1",
            "title": "Problem 1: Calculating RC Charge Time",
            "statement": "With R = 10 kΩ and C = 100 µF, what is τ, and when is it 99% charged?",
            "options": [
              {
                "id": "a",
                "label": "A) τ = 1.0 second; 99% charged at 5τ = 5.0 seconds",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) τ = 10 seconds",
                "correct": false
              }
            ],
            "solution": [
              "τ = 10,000 · 100e-6 = 1.0 s. Full charge occurs at 5τ = 5.0 s."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-05",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "5. Power Rail Decoupling & Transients (I = C·dv/dt)",
        "topic": "Noise Suppression",
        "summary": "Why every digital IC requires a 0.1 µF ceramic capacitor right at its VCC pins.",
        "scenario": "Microcontrollers crashing or rebooting spontaneously when adjacent inductive loads switch.",
        "intuition": "When logic gates switch states in nanoseconds, rapid current spikes (di/dt) create inductive voltage drops V = L (di/dt) across PCB traces. A local ceramic bypass cap provides instant charge locally, clamping rail bounce.",
        "notation": [
          {
            "sym": "di/dt",
            "name": "Current Slew Rate",
            "meaning": "Rate of current change in Amps/second"
          }
        ],
        "formulas": [
          {
            "label": "Inductive Rail Bounce",
            "math": "V_{spike} = L · \\frac{di}{dt}",
            "desc": "Voltage glitch across trace parasitic inductance"
          }
        ],
        "simType": "rc_circuit",
        "controls": [
          {
            "id": "rc_capacitance",
            "label": "Bypass Cap C",
            "min": 0.01,
            "max": 1.0,
            "step": 0.01,
            "val": 0.1,
            "unit": "µF"
          }
        ],
        "problems": [
          {
            "id": "dc5-p1",
            "title": "Problem 1: Inductive Spike Suppression",
            "statement": "An IC switches 200 mA in 5 nanoseconds across 10 nH trace inductance. What voltage spike occurs without a capacitor?",
            "options": [
              {
                "id": "a",
                "label": "A) 0.40 Volts spike (V = L · di/dt)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 0.001 Volts",
                "correct": false
              }
            ],
            "solution": [
              "V = 10e-9 · (0.200 / 5e-9) = 0.40 V. A bypass capacitor eliminates this glitch!"
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-06",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "6. Kirchhoff's Current Law (KCL) & Nodal Analysis",
        "topic": "Circuit Conservation",
        "summary": "Total current entering a junction equals total current leaving.",
        "scenario": "Analyzing multi-branch battery management systems (BMS) with solar and grid charging inputs.",
        "intuition": "Conservation of electric charge dictates that charge cannot accumulate at an infinitesimal point node. Therefore, the algebraic sum of all currents at any circuit node must equal zero: Σ I = 0.",
        "notation": [
          {
            "sym": "Σ I",
            "name": "Sum of Currents",
            "meaning": "Net algebraic current entering/exiting node"
          }
        ],
        "formulas": [
          {
            "label": "Kirchhoff's Current Law",
            "math": "\\sum I_{in} = \\sum I_{out}",
            "desc": "Charge conservation at junctions"
          }
        ],
        "simType": "wheatstone_bridge",
        "controls": [
          {
            "id": "wb_r1",
            "label": "Branch R1",
            "min": 50,
            "max": 500,
            "step": 10,
            "val": 200,
            "unit": "Ω"
          }
        ],
        "problems": [
          {
            "id": "dc6-p1",
            "title": "Problem 1: Junction Balance",
            "statement": "Currents I1 = +3A and I2 = +5A enter a node. Branch 3 draws 2A out. What is I4?",
            "options": [
              {
                "id": "a",
                "label": "A) I4 = 6A leaving the node",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) I4 = 10A entering",
                "correct": false
              }
            ],
            "solution": [
              "3 + 5 = 2 + I4 => I4 = 6 A leaving the node."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-07",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "7. Kirchhoff's Voltage Law (KVL) & Mesh Loops",
        "topic": "Loop Potential",
        "summary": "The sum of voltages around any closed circuit loop equals zero.",
        "scenario": "Calculating series LED current limiting resistors and transistor bias networks.",
        "intuition": "Conservation of energy dictates that hiking in a complete loop back to your starting point results in zero net change in gravitational potential. Similarly, traversing any closed circuit loop gives Σ V = 0.",
        "notation": [
          {
            "sym": "Σ V",
            "name": "Sum of Voltages",
            "meaning": "Net voltage around closed loop"
          }
        ],
        "formulas": [
          {
            "label": "Kirchhoff's Voltage Law",
            "math": "\\sum_{loop} V_k = 0",
            "desc": "Energy conservation in closed loops"
          }
        ],
        "simType": "wheatstone_bridge",
        "controls": [
          {
            "id": "wb_vs",
            "label": "Loop Supply V_s",
            "min": 5,
            "max": 24,
            "step": 1,
            "val": 12,
            "unit": "V"
          }
        ],
        "problems": [
          {
            "id": "dc7-p1",
            "title": "Problem 1: Series LED Resistor Sizing",
            "statement": "A 12V supply powers a 2.0V red LED at 20 mA. What series resistor R is required?",
            "options": [
              {
                "id": "a",
                "label": "A) 500 Ω (drops 10V at 20 mA)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 600 Ω",
                "correct": false
              }
            ],
            "solution": [
              "KVL: 12V - 2.0V - V_R = 0 => V_R = 10V. R = 10 / 0.020 = 500 Ω."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-08",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "8. The Wheatstone Bridge: Reading Sensor Microstrains",
        "topic": "Differential Bridges",
        "summary": "Balancing voltages to measure milliohm resistance changes in load cells.",
        "scenario": "Digital weighing scales and tire pressure sensors measuring micro-strain bending in metal beams.",
        "intuition": "A Wheatstone bridge converts tiny fractional changes in resistance ΔR into a clean differential voltage V_out = V_s (ΔR / 4R), cancelling common-mode baseline offsets.",
        "notation": [
          {
            "sym": "ΔR",
            "name": "Strain Resistance Change",
            "meaning": "Fractional sensor change (Ω)"
          }
        ],
        "formulas": [
          {
            "label": "Bridge Differential Voltage",
            "math": "V_{out} \\approx V_s · \\frac{\\Delta R}{4R}",
            "desc": "Linear sensitivity relation for small strains"
          }
        ],
        "simType": "wheatstone_bridge",
        "controls": [
          {
            "id": "wb_strain",
            "label": "Gauge ΔR (Ω)",
            "min": -2,
            "max": 2,
            "step": 0.1,
            "val": 0.7,
            "unit": "Ω"
          }
        ],
        "problems": [
          {
            "id": "dc8-p1",
            "title": "Problem 1: Bridge Output Voltage",
            "statement": "In a 350 Ω bridge with 10V supply, one gauge increases by 0.70 Ω. What is V_out?",
            "options": [
              {
                "id": "a",
                "label": "A) 5.0 mV (V_s · ΔR / 4R)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 50 mV",
                "correct": false
              }
            ],
            "solution": [
              "V_out ≈ 10 · (0.70 / (4 · 350)) = 10 · (0.70 / 1400) = 0.005 V = 5.0 mV."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-09",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "9. Diodes, Rectification & Flyback Protection",
        "topic": "Semiconductor Basics",
        "summary": "One-way valves for electric current and clamping inductive kickback spikes.",
        "scenario": "Relay driver transistors blowing up unless protected by a reverse-biased flyback diode across the coil.",
        "intuition": "A PN junction diode conducts when forward biased (V > 0.7V for silicon) and blocks reverse current. When an inductor is switched off, a flyback diode provides a recirculation path for current, clamping inductive kickback.",
        "notation": [
          {
            "sym": "V_f",
            "name": "Forward Voltage Drop",
            "meaning": "~0.7V for silicon, ~0.3V for Schottky"
          }
        ],
        "formulas": [
          {
            "label": "Diode Shockley Equation",
            "math": "I = I_s · (e^{\\frac{V}{n V_T}} - 1)",
            "desc": "Exponential current conduction"
          }
        ],
        "simType": "mosfet_opamp",
        "controls": [
          {
            "id": "mos_vgs",
            "label": "Bias Voltage",
            "min": 0,
            "max": 5,
            "step": 0.1,
            "val": 3.3,
            "unit": "V"
          }
        ],
        "problems": [
          {
            "id": "dc9-p1",
            "title": "Problem 1: Flyback Diode Function",
            "statement": "When an electromagnetic solenoid is suddenly switched off, what does the flyback diode do?",
            "options": [
              {
                "id": "a",
                "label": "A) Recirculates current through coil, clamping reverse voltage to ~0.7V",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Cuts off battery power",
                "correct": false
              }
            ],
            "solution": [
              "It clamps the collapsing magnetic field's high-voltage spike, saving the driver transistor."
            ]
          }
        ]
      },
      {
        "id": "electronics_dc-10",
        "trackId": "electronics_dc",
        "trackTitle": "DC Electronics & Hardware Design",
        "trackIcon": "⚡",
        "title": "10. Power MOSFETs as High-Efficiency Switches",
        "topic": "Power Transistors",
        "summary": "Switching 20A loads with 3.3V GPIOs with milliohm R_DS(on).",
        "scenario": "Controlling electric scooter brushless motors with 98% efficiency without heat sinks.",
        "intuition": "A MOSFET is a voltage-controlled switch. When gate voltage V_GS exceeds threshold, an inversion channel forms with resistance of only milliohms (R_DS(on)). Conduction power loss is P = I_D² · R_DS(on).",
        "notation": [
          {
            "sym": "R_{DS(on)}",
            "name": "On-Resistance",
            "meaning": "Drain-source channel resistance (mΩ)"
          },
          {
            "sym": "V_{GS}",
            "name": "Gate-Source Voltage",
            "meaning": "Control drive voltage (V)"
          }
        ],
        "formulas": [
          {
            "label": "MOSFET Conduction Power Loss",
            "math": "P_{loss} = I_D^2 · R_{DS(on)}",
            "desc": "Thermal heat dissipation"
          }
        ],
        "simType": "mosfet_opamp",
        "controls": [
          {
            "id": "mos_load_i",
            "label": "Load Current I_D (A)",
            "min": 1,
            "max": 30,
            "step": 1,
            "val": 15,
            "unit": "A"
          },
          {
            "id": "mos_rds",
            "label": "R_DS(on) (mΩ)",
            "min": 2,
            "max": 50,
            "step": 1,
            "val": 10,
            "unit": "mΩ"
          }
        ],
        "problems": [
          {
            "id": "dc10-p1",
            "title": "Problem 1: MOSFET Power Loss",
            "statement": "A MOSFET with R_DS(on) = 10 mΩ switches 15 Amps. What is its heat dissipation?",
            "options": [
              {
                "id": "a",
                "label": "A) 2.25 Watts (P = I² R)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 150 Watts",
                "correct": false
              }
            ],
            "solution": [
              "P = (15)² · 0.010 = 225 · 0.010 = 2.25 W."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "electronics_ac",
    "title": "AC Electronics, Impedance & Filters",
    "icon": "📻",
    "badge": "AC Signals",
    "description": "Complex numbers j=√-1, capacitive/inductive reactance, phasors, resonance, and active op-amp filters.",
    "capstone": {
      "id": "capstone-electronics_ac",
      "trackId": "electronics_ac",
      "title": "Capstone Project: Hi-Fi 3-Way Audio Crossover & Buffer Filter",
      "scenario": "Design a precision 3-way loudspeaker crossover splitting an audio signal into Woofer (<500 Hz), Midrange (500 Hz - 4 kHz), and Tweeter (>4 kHz) with unity-gain op-amp buffers.",
      "targetMetrics": [
        {
          "label": "Woofer Cutoff",
          "req": "480 - 520 Hz"
        },
        {
          "label": "Tweeter Cutoff",
          "req": "3.8 - 4.2 kHz"
        },
        {
          "label": "Passband Ripple",
          "req": "<= 1.0 dB"
        }
      ],
      "controls": [
        {
          "id": "cap_ac_r1",
          "label": "Filter R1 (kΩ)",
          "min": 1,
          "max": 20,
          "step": 0.5,
          "val": 10,
          "unit": "kΩ"
        },
        {
          "id": "cap_ac_c1",
          "label": "Filter C1 (nF)",
          "min": 1,
          "max": 100,
          "step": 1,
          "val": 32,
          "unit": "nF"
        }
      ]
    },
    "lessons": [
      {
        "id": "electronics_ac-01",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "1. AC Sine Waves & RMS Voltage (V_rms = V_p / √2)",
        "topic": "AC Fundamentals",
        "summary": "Why household 120V/230V AC wall outlets actually peak at 170V/325V.",
        "scenario": "Heating elements, light bulbs, and fuses respond to RMS effective heating power, not peak voltage.",
        "intuition": "An AC sinusoidal voltage alternates polarity. Root-Mean-Square (RMS) voltage represents the equivalent DC voltage that delivers identical heating power to a resistive load: V_rms = V_peak / √2.",
        "notation": [
          {
            "sym": "V_{rms}",
            "name": "RMS Voltage",
            "meaning": "Effective DC-equivalent heating voltage"
          },
          {
            "sym": "V_{peak}",
            "name": "Peak Amplitude",
            "meaning": "Maximum voltage crest"
          }
        ],
        "formulas": [
          {
            "label": "RMS Voltage Relation",
            "math": "V_{rms} = \\frac{V_{peak}}{\\sqrt{2}} \\approx 0.7071 · V_{peak}",
            "desc": "For pure sinusoidal AC waves"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_freq",
            "label": "Frequency f (Hz)",
            "min": 50,
            "max": 1000,
            "step": 50,
            "val": 220,
            "unit": "Hz"
          }
        ],
        "problems": [
          {
            "id": "ac1-p1",
            "title": "Problem 1: Calculating Peak AC Voltage",
            "statement": "A 120V AC wall outlet has what peak voltage V_peak?",
            "options": [
              {
                "id": "a",
                "label": "A) 169.7 Volts (120 · √2)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 120 Volts",
                "correct": false
              }
            ],
            "solution": [
              "V_peak = 120 · 1.4142 = 169.7 V."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-02",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "2. The Imaginary Unit in Engineering: Why j = √-1",
        "topic": "Complex Numbers",
        "summary": "Using j instead of i to prevent confusion with electric current i(t).",
        "scenario": "Multiplying a signal by j represents a 90° counter-clockwise rotation in the complex phasor plane.",
        "intuition": "Electrical engineers use j = √-1 because the symbol 'i' is already reserved for time-varying electrical current i(t). Multiplying by j rotates a phasor 90° forward in phase.",
        "notation": [
          {
            "sym": "j",
            "name": "Imaginary Unit",
            "meaning": "j = √-1 (j² = -1)"
          }
        ],
        "formulas": [
          {
            "label": "Euler's Phasor Formula",
            "math": "e^{j\\theta} = \\cos\\theta + j\\sin\\theta",
            "desc": "Cartesian to polar conversion"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_res",
            "label": "Resistance R",
            "min": 5,
            "max": 100,
            "step": 5,
            "val": 20,
            "unit": "Ω"
          }
        ],
        "problems": [
          {
            "id": "ac2-p1",
            "title": "Problem 1: Multiplying by j",
            "statement": "What does multiplying a sinusoidal voltage signal by j do geometrically?",
            "options": [
              {
                "id": "a",
                "label": "A) Shifts its phase forward by 90 degrees",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Doubles its frequency",
                "correct": false
              }
            ],
            "solution": [
              "j = 1 ∠ 90°. Multiplying rotates the phasor by +90° in the complex plane."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-03",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "3. Capacitive Reactance (X_C = 1/ωC) & -90° Phase Lag",
        "topic": "Capacitors in AC",
        "summary": "Why capacitors block DC (0 Hz) but pass high frequency RF signals freely.",
        "scenario": "Audio tone controls bleeding high-frequency treble hiss to ground while preserving deep bass.",
        "intuition": "In AC, a capacitor opposes current with reactance X_C = 1/(2π f C). Voltage lags current by 90° because charge must accumulate before voltage builds (ELI the ICE man).",
        "notation": [
          {
            "sym": "X_C",
            "name": "Capacitive Reactance",
            "meaning": "X_C = 1 / (ω · C) in Ohms (Ω)"
          }
        ],
        "formulas": [
          {
            "label": "Capacitive Reactance Formula",
            "math": "X_C = \\frac{1}{2\\pi · f · C}",
            "desc": "Drops as frequency rises"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_cap",
            "label": "Capacitance C",
            "min": 0.1,
            "max": 20,
            "step": 0.5,
            "val": 10,
            "unit": "µF"
          }
        ],
        "problems": [
          {
            "id": "ac3-p1",
            "title": "Problem 1: Reactance at 1 kHz",
            "statement": "What is the reactance of a 10 µF capacitor at 1,000 Hz?",
            "options": [
              {
                "id": "a",
                "label": "A) 15.9 Ω",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 159 Ω",
                "correct": false
              }
            ],
            "solution": [
              "X_C = 1 / (2π · 1000 · 10e-6) = 15.915 Ω."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-04",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "4. Inductive Reactance (X_L = ωL) & +90° Phase Lead",
        "topic": "Inductors in AC",
        "summary": "Why inductors pass DC freely but choke out high-frequency AC ripple.",
        "scenario": "Ferrite choke beads on USB cables suppressing megahertz radio frequency interference.",
        "intuition": "An inductor opposes changes in current by inducing counter-EMF. Inductive reactance X_L = 2π f L rises linearly with frequency. Voltage leads current by 90°.",
        "notation": [
          {
            "sym": "X_L",
            "name": "Inductive Reactance",
            "meaning": "X_L = ω · L in Ohms (Ω)"
          }
        ],
        "formulas": [
          {
            "label": "Inductive Reactance Formula",
            "math": "X_L = 2\\pi · f · L",
            "desc": "Rises with frequency"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_ind",
            "label": "Inductance L",
            "min": 5,
            "max": 200,
            "step": 5,
            "val": 50,
            "unit": "mH"
          }
        ],
        "problems": [
          {
            "id": "ac4-p1",
            "title": "Problem 1: Inductor Reactance at 60 Hz",
            "statement": "What is the reactance of a 50 mH inductor at 60 Hz?",
            "options": [
              {
                "id": "a",
                "label": "A) 18.8 Ω",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 300 Ω",
                "correct": false
              }
            ],
            "solution": [
              "X_L = 2π · 60 · 0.050 = 18.85 Ω."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-05",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "5. Complex Impedance (Z = R + jX) & Impedance Triangle",
        "topic": "AC Opposition",
        "summary": "Combining resistance and reactance via Pythagoras in the complex plane.",
        "scenario": "Impedance matching in 50 Ω RF coaxial cables and audio transmission lines to prevent signal reflection.",
        "intuition": "Total AC opposition is Impedance Z = R + j(X_L - X_C). Magnitude is |Z| = √(R² + X²). The phase angle θ = arctan(X/R) determines power factor.",
        "notation": [
          {
            "sym": "Z",
            "name": "Impedance",
            "meaning": "Complex AC opposition: |Z| ∠ θ (Ω)"
          }
        ],
        "formulas": [
          {
            "label": "Total Impedance Magnitude",
            "math": "|Z| = \\sqrt{R^2 + (X_L - X_C)^2}",
            "desc": "Hypotenuse of the impedance triangle"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_res",
            "label": "Resistor R",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 30,
            "unit": "Ω"
          }
        ],
        "problems": [
          {
            "id": "ac5-p1",
            "title": "Problem 1: Total Impedance Magnitude",
            "statement": "A circuit has R = 30 Ω and net reactance X = 40 Ω. What is |Z|?",
            "options": [
              {
                "id": "a",
                "label": "A) 50 Ω (√(30² + 40²))",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 70 Ω",
                "correct": false
              }
            ],
            "solution": [
              "|Z| = √(900 + 1600) = √2500 = 50 Ω."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-06",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "6. Rotating Phasors & Polar Form (V = V_0 ∠ θ)",
        "topic": "Phasor Math",
        "summary": "Transforming difficult differential equations into simple algebra.",
        "scenario": "Power grid synchronizers measuring phase angle difference before closing generator circuit breakers.",
        "intuition": "A phasor represents a sinusoidal wave as a vector rotating in the complex plane at angular frequency ω. Complex arithmetic replaces differential calculus: V = I · Z.",
        "notation": [
          {
            "sym": "∠ θ",
            "name": "Phase Angle",
            "meaning": "Angular displacement in degrees or radians"
          }
        ],
        "formulas": [
          {
            "label": "Phasor Ohm's Law",
            "math": "\\hat{V} = \\hat{I} · Z",
            "desc": "Algebraic circuit analysis"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_res",
            "label": "Resistance R",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 20,
            "unit": "Ω"
          }
        ],
        "problems": [
          {
            "id": "ac6-p1",
            "title": "Problem 1: Phasor Voltage Calculation",
            "statement": "Current I = 2 ∠ -30° A flows through Z = 10 ∠ 45° Ω. What is voltage V?",
            "options": [
              {
                "id": "a",
                "label": "A) V = 20 ∠ +15° Volts",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) V = 20 ∠ -75° Volts",
                "correct": false
              }
            ],
            "solution": [
              "V = I · Z = (2 · 10) ∠ (-30° + 45°) = 20 ∠ 15° V."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-07",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "7. Real Power (W), Reactive Power (VAR) & Power Factor",
        "topic": "Power Engineering",
        "summary": "Why factories install giant capacitor banks to keep Power Factor >= 0.95.",
        "scenario": "Industrial motors drawing useless reactive current that overheats transformers without doing mechanical work.",
        "intuition": "Real power P (Watts) does useful work. Reactive power Q (Volt-Amperes Reactive) sloshes back and forth sustaining magnetic fields. Power Factor cos(φ) = P / S.",
        "notation": [
          {
            "sym": "cos(φ)",
            "name": "Power Factor",
            "meaning": "Ratio of real power to apparent power: P / S"
          }
        ],
        "formulas": [
          {
            "label": "Apparent Power Triangle",
            "math": "S = \\sqrt{P^2 + Q^2} = V_{rms} · I_{rms}",
            "desc": "Combined power in Volt-Amperes (VA)"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_res",
            "label": "Load R",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 40,
            "unit": "Ω"
          }
        ],
        "problems": [
          {
            "id": "ac7-p1",
            "title": "Problem 1: Calculating Power Factor",
            "statement": "A factory consumes 80 kW real power and 60 kVAR reactive power. What is its Power Factor?",
            "options": [
              {
                "id": "a",
                "label": "A) PF = 0.80 (cos φ = 80 / 100)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) PF = 1.00",
                "correct": false
              }
            ],
            "solution": [
              "S = √(80² + 60²) = 100 kVA. PF = 80 / 100 = 0.80."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-08",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "8. Passive RC Low-Pass & High-Pass Filters",
        "topic": "Frequency Filtering",
        "summary": "The -3 dB cutoff frequency f_c = 1 / (2πRC) where output power drops by half.",
        "scenario": "Separating deep bass frequencies from treble in loudspeaker crossover networks.",
        "intuition": "A low-pass filter passes frequencies below cutoff f_c = 1/(2πRC) and attenuates higher frequencies by 20 dB per decade. A high-pass filter reverses the resistor and capacitor positions.",
        "notation": [
          {
            "sym": "f_c",
            "name": "Cutoff Frequency",
            "meaning": "Half-power (-3 dB) frequency threshold"
          }
        ],
        "formulas": [
          {
            "label": "Cutoff Frequency Formula",
            "math": "f_c = \\frac{1}{2\\pi · R · C}",
            "desc": "Standard RC filter cutoff"
          }
        ],
        "simType": "rc_circuit",
        "controls": [
          {
            "id": "rc_resistance",
            "label": "Resistor R",
            "min": 100,
            "max": 10000,
            "step": 100,
            "val": 1000,
            "unit": "Ω"
          },
          {
            "id": "rc_capacitance",
            "label": "Capacitor C",
            "min": 0.1,
            "max": 10,
            "step": 0.1,
            "val": 1.0,
            "unit": "µF"
          }
        ],
        "problems": [
          {
            "id": "ac8-p1",
            "title": "Problem 1: Filter Cutoff Sizing",
            "statement": "With R = 1.0 kΩ and C = 0.1 µF, what is cutoff frequency f_c?",
            "options": [
              {
                "id": "a",
                "label": "A) 1,591 Hz (1.59 kHz)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 150 Hz",
                "correct": false
              }
            ],
            "solution": [
              "f_c = 1 / (2π · 1000 · 0.1e-6) = 1 / (6.283e-4) = 1,591.5 Hz."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-09",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "9. Series & Parallel RLC Resonance (f_0 = 1 / 2π√LC)",
        "topic": "Tuned Circuits",
        "summary": "Tuning into radio stations by canceling inductive and capacitive reactances.",
        "scenario": "AM and FM radio tuners selecting one specific broadcast frequency while completely rejecting adjacent channels.",
        "intuition": "At resonance, X_L = X_C. The reactances cancel out, leaving pure resistance R. In series RLC, impedance reaches minimum; in parallel, impedance reaches maximum.",
        "notation": [
          {
            "sym": "f_0",
            "name": "Resonant Frequency",
            "meaning": "Frequency where X_L = X_C (Hz)"
          }
        ],
        "formulas": [
          {
            "label": "Resonant Frequency Formula",
            "math": "f_0 = \\frac{1}{2\\pi · \\sqrt{L · C}}",
            "desc": "Undamped natural LC resonance"
          }
        ],
        "simType": "rlc_resonance",
        "controls": [
          {
            "id": "rlc_ind",
            "label": "Inductance L",
            "min": 10,
            "max": 200,
            "step": 10,
            "val": 100,
            "unit": "mH"
          },
          {
            "id": "rlc_cap",
            "label": "Capacitance C",
            "min": 0.1,
            "max": 20,
            "step": 0.5,
            "val": 2.5,
            "unit": "µF"
          }
        ],
        "problems": [
          {
            "id": "ac9-p1",
            "title": "Problem 1: AM Radio Tank Sizing",
            "statement": "An LC tank has L = 100 µH and C = 250 pF. What is resonant frequency f_0?",
            "options": [
              {
                "id": "a",
                "label": "A) 1.007 MHz (AM Broadcast Band)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 100 kHz",
                "correct": false
              }
            ],
            "solution": [
              "f_0 = 1 / (2π · √(100e-6 · 250e-12)) = 1,006,584 Hz ≈ 1.01 MHz."
            ]
          }
        ]
      },
      {
        "id": "electronics_ac-10",
        "trackId": "electronics_ac",
        "trackTitle": "AC Electronics, Impedance & Filters",
        "trackIcon": "📻",
        "title": "10. Op-Amps: The Golden Rules & Active Filters",
        "topic": "Operational Amplifiers",
        "summary": "Infinite input impedance and negative feedback virtual short: V+ = V-.",
        "scenario": "Conditioning low-voltage thermocouple sensors with high common-mode noise rejection.",
        "intuition": "Golden Rules: (1) Inputs draw zero current (I+ = I- = 0). (2) Negative feedback forces V- = V+. Active filters use op-amps to filter signals without signal attenuation.",
        "notation": [
          {
            "sym": "A_v",
            "name": "Voltage Gain",
            "meaning": "Output voltage amplitude / input voltage amplitude"
          }
        ],
        "formulas": [
          {
            "label": "Non-Inverting Op-Amp Gain",
            "math": "V_{out} = V_{in} · \\left(1 + \\frac{R_f}{R_{in}}\\right)",
            "desc": "Stable active amplification"
          }
        ],
        "simType": "mosfet_opamp",
        "controls": [
          {
            "id": "op_rf",
            "label": "Feedback R_f",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 90,
            "unit": "kΩ"
          },
          {
            "id": "op_r1",
            "label": "Input R_1",
            "min": 1,
            "max": 20,
            "step": 1,
            "val": 10,
            "unit": "kΩ"
          }
        ],
        "problems": [
          {
            "id": "ac10-p1",
            "title": "Problem 1: Non-Inverting Op-Amp Gain",
            "statement": "With R_f = 90 kΩ and R_in = 10 kΩ, what is non-inverting gain A_v?",
            "options": [
              {
                "id": "a",
                "label": "A) Gain = 10× (1 + 90/10)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Gain = 9×",
                "correct": false
              }
            ],
            "solution": [
              "A_v = 1 + (90 / 10) = 1 + 9 = 10×."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell",
    "title": "Electromagnetism & Maxwell's Equations",
    "icon": "🧲",
    "badge": "Field Theory",
    "description": "Magnetic flux, Gauss's laws, Faraday induction, Lenz's law, Ampere-Maxwell displacement current, and motor torque.",
    "capstone": {
      "id": "capstone-mag_maxwell",
      "trackId": "mag_maxwell",
      "title": "Capstone Project: High-Efficiency Brushless DC Motor Stator Sizer",
      "scenario": "Design the stator coil windings (turns N, wire gauge, slot area) and permanent magnet rotor strength to produce 15 N·m of continuous torque at 3,000 RPM with <50W copper resistive loss.",
      "targetMetrics": [
        {
          "label": "Stator Output Torque",
          "req": ">= 15.0 N·m"
        },
        {
          "label": "Copper Resistive Loss",
          "req": "<= 50.0 W"
        },
        {
          "label": "Back-EMF Constant",
          "req": "0.045 - 0.055 V/(rad/s)"
        }
      ],
      "controls": [
        {
          "id": "cap_mag_turns",
          "label": "Turns / Slot",
          "min": 10,
          "max": 80,
          "step": 2,
          "val": 36,
          "unit": "turns"
        },
        {
          "id": "cap_mag_wire",
          "label": "Wire Gauge (mm²)",
          "min": 0.5,
          "max": 3.0,
          "step": 0.1,
          "val": 1.5,
          "unit": "mm²"
        }
      ]
    },
    "lessons": [
      {
        "id": "mag_maxwell-01",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "1. Magnetic Fields & Flux Density B",
        "topic": "Magnetism Basics",
        "summary": "Magnetic field lines, dipole moments, and permanent magnets.",
        "scenario": "Neodymium N52 permanent magnets generating 1.4 Tesla fields inside electric vehicle motors.",
        "intuition": "Magnetic fields are vector fields created by moving electric charges or electron spin dipoles. Flux density B is measured in Teslas (T). Field lines always point from North to South externally.",
        "notation": [
          {
            "sym": "B",
            "name": "Magnetic Flux Density",
            "meaning": "Field strength in Teslas (T)"
          }
        ],
        "formulas": [
          {
            "label": "Magnetic Dipole Moment",
            "math": "\\tau = \\mathbf{m} \\times \\mathbf{B}",
            "desc": "Torque on magnetic dipole"
          }
        ],
        "simType": "faraday_induction",
        "controls": [
          {
            "id": "mag_bfield",
            "label": "Magnet Strength B",
            "min": 0.1,
            "max": 2.0,
            "step": 0.1,
            "val": 1.2,
            "unit": "T"
          }
        ],
        "problems": [
          {
            "id": "em1-p1",
            "title": "Problem 1: Neodymium vs Earth Field",
            "statement": "Earth's field is ~50 µT. How many times stronger is a 1.2 T neodymium magnet?",
            "options": [
              {
                "id": "a",
                "label": "A) 24,000 times stronger!",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 100 times",
                "correct": false
              }
            ],
            "solution": [
              "Ratio = 1.2 / (50e-6) = 24,000×."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-02",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "2. Magnetic Flux (Φ_B = ∫ B · dA)",
        "topic": "Flux Linkage",
        "summary": "Measuring total magnetic field lines penetrating a coil surface area.",
        "scenario": "Transformers concentrating magnetic flux through laminated silicon steel cores to minimize leakage.",
        "intuition": "Magnetic flux Φ_B represents the surface integral of field B perpendicular to area A: Φ_B = B · A · cos(θ). It is measured in Webers (Wb; 1 Wb = 1 T·m²).",
        "notation": [
          {
            "sym": "Φ_B",
            "name": "Magnetic Flux",
            "meaning": "Field lines through surface (Webers, Wb)"
          }
        ],
        "formulas": [
          {
            "label": "Magnetic Flux Equation",
            "math": "\\Phi_B = B · A · \\cos\\theta",
            "desc": "Maximum when perpendicular"
          }
        ],
        "simType": "faraday_induction",
        "controls": [
          {
            "id": "mag_bfield",
            "label": "Field B (T)",
            "min": 0.1,
            "max": 2.0,
            "step": 0.1,
            "val": 0.5,
            "unit": "T"
          }
        ],
        "problems": [
          {
            "id": "em2-p1",
            "title": "Problem 1: Calculating Magnetic Flux",
            "statement": "A field of B = 0.5 T passes perpendicular through a coil of area A = 0.04 m². What is Φ_B?",
            "options": [
              {
                "id": "a",
                "label": "A) 0.020 Webers (Wb)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 12.5 Wb",
                "correct": false
              }
            ],
            "solution": [
              "Φ_B = B · A = 0.5 · 0.04 = 0.020 Wb."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-03",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "3. Gauss's Law for Electricity (∇ · E = ρ/ε_0)",
        "topic": "Maxwell Eq 1",
        "summary": "Electric charges are the physical sources and sinks of electric fields.",
        "scenario": "Electric field divergence leaving positive protons and terminating on negative electrons.",
        "intuition": "Gauss's Law states that net electric flux through any closed surface equals total enclosed charge divided by permittivity ε_0. In differential form: ∇ · E = ρ / ε_0.",
        "notation": [
          {
            "sym": "∇ · E",
            "name": "Divergence of E",
            "meaning": "Outward flux per unit volume (C/m³ / (F/m))"
          }
        ],
        "formulas": [
          {
            "label": "Gauss's Law (Differential)",
            "math": "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}",
            "desc": "Charges create electric divergence"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_amp",
            "label": "E-Field Amplitude",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": "V/m"
          }
        ],
        "problems": [
          {
            "id": "em3-p1",
            "title": "Problem 1: Divergence in Free Space",
            "statement": "What is the divergence ∇ · E in free space where charge density ρ = 0?",
            "options": [
              {
                "id": "a",
                "label": "A) ∇ · E = 0 (Field lines cannot start or end in empty space)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Infinite",
                "correct": false
              }
            ],
            "solution": [
              "Without free charge (ρ = 0), divergence is identically zero."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-04",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "4. Gauss's Law for Magnetism (∇ · B = 0)",
        "topic": "Maxwell Eq 2",
        "summary": "No magnetic monopoles exist in the universe.",
        "scenario": "If you cut a bar magnet in half, you never isolate a North pole; you get two smaller dipoles!",
        "intuition": "Because there are no isolated magnetic charges (monopoles), magnetic field lines never start or stop; they always form continuous closed loops: ∇ · B = 0.",
        "notation": [
          {
            "sym": "∇ · B",
            "name": "Divergence of B",
            "meaning": "Always exactly ZERO everywhere"
          }
        ],
        "formulas": [
          {
            "label": "Gauss's Law for Magnetism",
            "math": "\\nabla \\cdot \\mathbf{B} = 0",
            "desc": "Magnetic lines form closed continuous loops"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_amp",
            "label": "Field Strength",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "em4-p1",
            "title": "Problem 1: Meaning of ∇ · B = 0",
            "statement": "What does ∇ · B = 0 physically guarantee about magnetic field lines?",
            "options": [
              {
                "id": "a",
                "label": "A) Magnetic lines always form continuous closed loops",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Magnetism is zero",
                "correct": false
              }
            ],
            "solution": [
              "Zero divergence proves magnetic lines have no beginning or end points; loops only."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-05",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "5. Faraday's Law of Induction (∇ × E = -∂B/∂t)",
        "topic": "Maxwell Eq 3",
        "summary": "A changing magnetic field curls an electric field to drive current.",
        "scenario": "Electric power generators spinning copper coils in dams and wind turbines.",
        "intuition": "Whenever magnetic flux through a loop changes over time, an Electromotive Force (EMF) is induced: EMF = -N (dΦ/dt). In differential form: ∇ × E = -∂B/∂t.",
        "notation": [
          {
            "sym": "∇ × E",
            "name": "Curl of E",
            "meaning": "Circulating electric field density (V/m²)"
          }
        ],
        "formulas": [
          {
            "label": "Faraday's Law of Induction",
            "math": "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}",
            "desc": "Changing B generates curling E"
          }
        ],
        "simType": "faraday_induction",
        "controls": [
          {
            "id": "mag_turns",
            "label": "Coil Turns N",
            "min": 10,
            "max": 500,
            "step": 10,
            "val": 100,
            "unit": "turns"
          }
        ],
        "problems": [
          {
            "id": "em5-p1",
            "title": "Problem 1: Generator Induced EMF",
            "statement": "Magnetic flux drops by 0.10 Wb in 0.02 seconds through a 100-turn coil. What EMF is induced?",
            "options": [
              {
                "id": "a",
                "label": "A) 500 Volts (N · ΔΦ / Δt)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 5.0 Volts",
                "correct": false
              }
            ],
            "solution": [
              "EMF = 100 · (0.10 / 0.02) = 100 · 5 = 500 V."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-06",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "6. Lenz's Law & Eddy Current Braking",
        "topic": "Magnetic Inertia",
        "summary": "Nature resists changing magnetic states.",
        "scenario": "Roller coasters stopping smoothly using copper fins dropping between permanent magnets with zero friction or pads.",
        "intuition": "The minus sign in Faraday's law represents Lenz's Law: induced currents flow in whatever direction creates a secondary magnetic field that opposes the change that created it.",
        "notation": [
          {
            "sym": "-",
            "name": "Lenz Negative Sign",
            "meaning": "Indicates reactive opposition to change"
          }
        ],
        "formulas": [
          {
            "label": "Lenz's Law Principle",
            "math": "\\mathcal{E} = -\\frac{d\\Phi_B}{dt}",
            "desc": "Opposes flux variation"
          }
        ],
        "simType": "faraday_induction",
        "controls": [
          {
            "id": "mag_speed",
            "label": "Magnet Velocity v",
            "min": 0.1,
            "max": 5.0,
            "step": 0.1,
            "val": 2.0,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "em6-p1",
            "title": "Problem 1: Magnet in Copper Pipe",
            "statement": "When a magnet falls through a copper pipe, why does it fall at a slow, constant speed?",
            "options": [
              {
                "id": "a",
                "label": "A) Induced eddy currents create a field that repels the magnet upward",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Copper is sticky",
                "correct": false
              }
            ],
            "solution": [
              "Lenz's law: induced circulating currents create an opposing magnetic field that counters the motion."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-07",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "7. Ampère's Circuital Law & Solenoid Fields",
        "topic": "Current-Generated Magnetism",
        "summary": "Electric currents create looping magnetic fields around conductors.",
        "scenario": "Magnetic Resonance Imaging (MRI) superconducting coils generating 3.0 Tesla magnetic fields.",
        "intuition": "Ampère's law states that line integral of B around a closed loop equals μ_0 times enclosed electric current: ∮ B · dl = μ_0 I_enc. Inside a long solenoid, B = μ_0 n I.",
        "notation": [
          {
            "sym": "μ_0",
            "name": "Vacuum Permeability",
            "meaning": "4π × 10⁻⁷ H/m"
          }
        ],
        "formulas": [
          {
            "label": "Solenoid Magnetic Field",
            "math": "B = \\mu_0 · n · I",
            "desc": "Uniform field inside tightly wound coil"
          }
        ],
        "simType": "faraday_induction",
        "controls": [
          {
            "id": "mag_turns",
            "label": "Turns / meter",
            "min": 100,
            "max": 2000,
            "step": 100,
            "val": 1000,
            "unit": "n"
          }
        ],
        "problems": [
          {
            "id": "em7-p1",
            "title": "Problem 1: Solenoid Field Strength",
            "statement": "A solenoid with 1,000 turns/m carries 5.0 Amps in air. What is internal field B?",
            "options": [
              {
                "id": "a",
                "label": "A) B = 6.28 mT",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 100 T",
                "correct": false
              }
            ],
            "solution": [
              "B = 4π×10⁻⁷ · 1000 · 5 = 0.00628 T = 6.28 mT."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-08",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "8. Maxwell's Displacement Current (∂E/∂t)",
        "topic": "Maxwell Eq 4",
        "summary": "A changing electric field creates a magnetic field.",
        "scenario": "Completing the mathematical puzzle of capacitor charging currents and unifying electromagnetism.",
        "intuition": "Maxwell added the term μ_0 ε_0 (∂E/∂t) to Ampère's Law, proving that changing electric fields generate curling magnetic fields even across vacuum gaps where no physical charges flow.",
        "notation": [
          {
            "sym": "∂E/∂t",
            "name": "Displacement Term",
            "meaning": "Time rate of change of electric field"
          }
        ],
        "formulas": [
          {
            "label": "Ampère-Maxwell Law",
            "math": "\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}",
            "desc": "Currents and changing E curl B"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_freq",
            "label": "Frequency (GHz)",
            "min": 0.5,
            "max": 4.0,
            "step": 0.1,
            "val": 1.5,
            "unit": "GHz"
          }
        ],
        "problems": [
          {
            "id": "em8-p1",
            "title": "Problem 1: Why Add Displacement Current?",
            "statement": "Why did Maxwell add displacement current to Ampère's Law?",
            "options": [
              {
                "id": "a",
                "label": "A) To preserve charge conservation across capacitor plates",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) To increase voltage",
                "correct": false
              }
            ],
            "solution": [
              "Between capacitor plates, no charges flow across the vacuum gap; changing E acts as a virtual displacement current that generates B!"
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-09",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "9. EM Wave Propagation at Light Speed (c = 1/√μ_0 ε_0)",
        "topic": "Wave Derivation",
        "summary": "Unifying electricity, magnetism, and light into one self-propagating wave equation.",
        "scenario": "Wi-Fi, radar, cell phones, and sunlight traveling at 300,000 km/s through deep space vacuum.",
        "intuition": "Combining Faraday's law and Ampère-Maxwell law in vacuum yields the wave equation ∇²E = (1/c²) ∂²E/∂t², where wave speed is c = 1/√(μ_0 ε_0) ≈ 3.0 × 10⁸ m/s.",
        "notation": [
          {
            "sym": "c",
            "name": "Speed of Light",
            "meaning": "299,792,458 m/s in vacuum"
          }
        ],
        "formulas": [
          {
            "label": "Speed of Light Formula",
            "math": "c = \\frac{1}{\\sqrt{\\mu_0 · \\varepsilon_0}}",
            "desc": "Derived directly from vacuum permeability and permittivity!"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_freq",
            "label": "Frequency (GHz)",
            "min": 0.5,
            "max": 3.0,
            "step": 0.1,
            "val": 1.5,
            "unit": "GHz"
          }
        ],
        "problems": [
          {
            "id": "em9-p1",
            "title": "Problem 1: Calculating Speed of Light",
            "statement": "Using μ_0 = 4π×10⁻⁷ and ε_0 = 8.854×10⁻¹², calculate wave speed c.",
            "options": [
              {
                "id": "a",
                "label": "A) 2.998 × 10⁸ m/s (The Speed of Light!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 343 m/s",
                "correct": false
              }
            ],
            "solution": [
              "c = 1 / √(4π×10⁻⁷ · 8.854×10⁻¹²) = 299,792,458 m/s."
            ]
          }
        ]
      },
      {
        "id": "mag_maxwell-10",
        "trackId": "mag_maxwell",
        "trackTitle": "Electromagnetism & Maxwell's Equations",
        "trackIcon": "🧲",
        "title": "10. Lorentz Force & Motor Torque (F = I(L × B))",
        "topic": "Electromechanical Power",
        "summary": "How magnetic fields exert mechanical force on current-carrying conductors.",
        "scenario": "Electric vehicles delivering 500 N·m of instant acceleration torque.",
        "intuition": "A charge q moving with velocity v in magnetic field B experiences Lorentz force F = q(v × B). For a wire of length L carrying current I: F = I (L × B). In a motor, this generates continuous rotor torque.",
        "notation": [
          {
            "sym": "F",
            "name": "Lorentz Force",
            "meaning": "Motor force in Newtons (N)"
          }
        ],
        "formulas": [
          {
            "label": "Conductor Lorentz Force",
            "math": "\\mathbf{F} = I · (\\mathbf{L} \\times \\mathbf{B})",
            "desc": "Force perpendicular to both current and magnetic field"
          }
        ],
        "simType": "faraday_induction",
        "controls": [
          {
            "id": "mag_bfield",
            "label": "Magnetic Field B",
            "min": 0.5,
            "max": 2.0,
            "step": 0.1,
            "val": 1.5,
            "unit": "T"
          }
        ],
        "problems": [
          {
            "id": "em10-p1",
            "title": "Problem 1: Motor Force on a Wire",
            "statement": "A 0.20m wire carries 10A perpendicular to a 1.5 T field. What force is exerted on the wire?",
            "options": [
              {
                "id": "a",
                "label": "A) 3.0 Newtons (F = I · L · B)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 30 Newtons",
                "correct": false
              }
            ],
            "solution": [
              "F = 10 · 0.20 · 1.5 = 3.0 N."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "waves_optics",
    "title": "Sound, Waves & Optics",
    "icon": "🌊",
    "badge": "Wave Physics",
    "description": "Acoustic decibels, resonance, Snell's law, total internal reflection, and wave-particle duality.",
    "capstone": {
      "id": "capstone-waves_optics",
      "trackId": "waves_optics",
      "title": "Capstone Project: Multi-Kilometer Fiber Optic Telecom Link Budget",
      "scenario": "Size the laser transmitter optical power (dBm), fiber core refractive index, and photodiode receiver sensitivity to guarantee 10 Gbps transmission across a 40 km link with <15 dB total attenuation.",
      "targetMetrics": [
        {
          "label": "Total Link Loss",
          "req": "<= 15.0 dB"
        },
        {
          "label": "Numerical Aperture (NA)",
          "req": ">= 0.20"
        },
        {
          "label": "Receiver Power Margin",
          "req": ">= 3.0 dB"
        }
      ],
      "controls": [
        {
          "id": "cap_opt_power",
          "label": "Transmitter Power (dBm)",
          "min": 0,
          "max": 10,
          "step": 1,
          "val": 4,
          "unit": "dBm"
        },
        {
          "id": "cap_opt_core",
          "label": "Core Index n1",
          "min": 1.45,
          "max": 1.55,
          "step": 0.01,
          "val": 1.48,
          "unit": ""
        }
      ]
    },
    "lessons": [
      {
        "id": "waves_optics-01",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "1. Wave Speed, Frequency & Wavelength (v = f·λ)",
        "topic": "Wave Kinematics",
        "summary": "The universal relationship governing all acoustic, optical, and electromagnetic waves.",
        "scenario": "Why deep bass notes travel through reinforced concrete walls while high treble is blocked.",
        "intuition": "A wave transmits energy through space without permanently transporting matter. Wave speed v = f · λ is a constant property of the medium.",
        "notation": [
          {
            "sym": "v",
            "name": "Wave Speed",
            "meaning": "Propagation velocity in medium (m/s)"
          },
          {
            "sym": "f",
            "name": "Frequency",
            "meaning": "Cycles per second (Hz)"
          },
          {
            "sym": "λ",
            "name": "Wavelength",
            "meaning": "Distance between crests (m)"
          }
        ],
        "formulas": [
          {
            "label": "Universal Wave Equation",
            "math": "v = f · \\lambda",
            "desc": "Speed equals frequency times wavelength"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "opt_angle",
            "label": "Angle θ",
            "min": 10,
            "max": 80,
            "step": 5,
            "val": 45,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "w1-p1",
            "title": "Problem 1: Sound Wavelength",
            "statement": "A sound wave at 440 Hz (Concert Pitch A4) travels in air at 343 m/s. What is its wavelength λ?",
            "options": [
              {
                "id": "a",
                "label": "A) 0.780 meters (78 cm)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 4.40 meters",
                "correct": false
              }
            ],
            "solution": [
              "λ = v / f = 343 / 440 = 0.7795 m ≈ 78 cm."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-02",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "2. Sound Pressure Level & The Decibel Scale (dB SPL)",
        "topic": "Acoustics",
        "summary": "Why human hearing is measured logarithmically across 6 orders of magnitude.",
        "scenario": "OSHA industrial noise regulations limiting 8-hour worker exposure to 85 dBA.",
        "intuition": "Because the human ear senses pressures from 20 µPa to 20 Pa (a factor of 1,000,000!), engineers use decibels: SPL = 20 log10(P / P_0).",
        "notation": [
          {
            "sym": "SPL",
            "name": "Sound Pressure Level",
            "meaning": "Logarithmic decibels (dB)"
          },
          {
            "sym": "P_0",
            "name": "Threshold Pressure",
            "meaning": "20 µPa (hearing threshold)"
          }
        ],
        "formulas": [
          {
            "label": "Sound Pressure Level Equation",
            "math": "\\text{SPL} = 20 · \\log_{10}\\left(\\frac{P}{P_0}\\right)",
            "desc": "Decibels relative to 20 µPa"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "snd_spl",
            "label": "Sound Pressure (dB)",
            "min": 40,
            "max": 120,
            "step": 5,
            "val": 80,
            "unit": "dB"
          }
        ],
        "problems": [
          {
            "id": "w2-p1",
            "title": "Problem 1: SPL from Pressure",
            "statement": "What is the SPL of a sound pressure of 0.20 Pa (P_0 = 20 µPa)?",
            "options": [
              {
                "id": "a",
                "label": "A) 80 dB SPL",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 10 dB SPL",
                "correct": false
              }
            ],
            "solution": [
              "SPL = 20 · log10(0.20 / 20e-6) = 20 · log10(10,000) = 20 · 4 = 80 dB."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-03",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "3. Decibel Addition: The +3 dB Rule for Noise Sources",
        "topic": "Acoustic Power",
        "summary": "Why two identical 80 dB machines produce 83 dB, NOT 160 dB.",
        "scenario": "Airport and highway noise barrier engineering.",
        "intuition": "Uncorrelated acoustic sound powers add linearly (W_tot = W1 + W2). In decibels, doubling sound power adds exactly 10 log10(2) = +3.01 dB.",
        "notation": [
          {
            "sym": "+3 dB",
            "name": "Power Doubling",
            "meaning": "100% increase in raw acoustic power"
          }
        ],
        "formulas": [
          {
            "label": "Decibel Power Sum",
            "math": "L_{tot} = 10 · \\log_{10}\\left(10^{\\frac{L_1}{10}} + 10^{\\frac{L_2}{10}}\\right)",
            "desc": "Incoherent noise summation"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "snd_spl",
            "label": "Single Source SPL",
            "min": 50,
            "max": 100,
            "step": 5,
            "val": 85,
            "unit": "dB"
          }
        ],
        "problems": [
          {
            "id": "w3-p1",
            "title": "Problem 1: Adding Equal Sources",
            "statement": "Two identical diesel generators each produce 85 dB. What is combined sound level?",
            "options": [
              {
                "id": "a",
                "label": "A) 88 dB (+3 dB for double power)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 170 dB",
                "correct": false
              }
            ],
            "solution": [
              "85 dB + 10·log10(2) = 85 + 3.01 = 88 dB."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-04",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "4. Standing Waves & Acoustic Pipe Resonance",
        "topic": "Acoustic Cavities",
        "summary": "Resonant harmonics in organ pipes, exhaust headers, and musical horns.",
        "scenario": "Tuning car intake runners to ram air into cylinders at specific engine RPMs via Helmholtz resonance.",
        "intuition": "Reflections at open and closed pipe boundaries create stationary standing wave nodes and antinodes. In an open-open pipe, resonance occurs at f_n = n v / (2L).",
        "notation": [
          {
            "sym": "f_n",
            "name": "Harmonic Frequency",
            "meaning": "Resonant frequency of mode n (Hz)"
          }
        ],
        "formulas": [
          {
            "label": "Open-Open Pipe Resonance",
            "math": "f_n = \\frac{n · v}{2L}",
            "desc": "n = 1, 2, 3..."
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "snd_spl",
            "label": "Acoustic SPL",
            "min": 40,
            "max": 110,
            "step": 5,
            "val": 75,
            "unit": "dB"
          }
        ],
        "problems": [
          {
            "id": "w4-p1",
            "title": "Problem 1: Organ Pipe Fundamental",
            "statement": "In an open-open pipe of length L = 1.0 m (v = 343 m/s), what is fundamental f_1?",
            "options": [
              {
                "id": "a",
                "label": "A) 171.5 Hz (v / 2L)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 343 Hz",
                "correct": false
              }
            ],
            "solution": [
              "f_1 = 343 / (2 · 1.0) = 171.5 Hz."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-05",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "5. The Doppler Effect in Sound & Radar",
        "topic": "Frequency Shift",
        "summary": "Why a vehicle siren drops in pitch as it speeds past a stationary listener.",
        "scenario": "Police radar speed guns and weather Doppler radar detecting rotating tornadic supercells.",
        "intuition": "As a sound source moves toward an observer, wave crests are bunched together in front, shortening wavelength and raising perceived frequency: f' = f [v / (v - v_s)].",
        "notation": [
          {
            "sym": "f'",
            "name": "Observed Frequency",
            "meaning": "Shifted frequency heard by observer"
          }
        ],
        "formulas": [
          {
            "label": "Doppler Frequency Shift",
            "math": "f' = f · \\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)",
            "desc": "Upper signs for moving toward each other"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "opt_angle",
            "label": "Angle",
            "min": 10,
            "max": 80,
            "step": 5,
            "val": 45,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "w5-p1",
            "title": "Problem 1: Approaching Siren Pitch",
            "statement": "A 1,000 Hz siren approaches at 34.3 m/s (v_sound = 343 m/s). What pitch is heard?",
            "options": [
              {
                "id": "a",
                "label": "A) 1,111 Hz (Higher pitch)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 900 Hz",
                "correct": false
              }
            ],
            "solution": [
              "f' = 1000 · [343 / (343 - 34.3)] = 1000 · (343 / 308.7) = 1,111 Hz."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-06",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "6. Refractive Index & Speed of Light in Glass",
        "topic": "Optics Basics",
        "summary": "Light slowing down from 300,000 km/s in vacuum to 200,000 km/s in glass.",
        "scenario": "Prescription eyeglass lenses bending light to focus crisp images onto the human retina.",
        "intuition": "The refractive index n = c / v measures how much light slows down inside a dielectric material due to atomic polarization.",
        "notation": [
          {
            "sym": "n",
            "name": "Refractive Index",
            "meaning": "Ratio c / v (Air ≈ 1.0, Glass ≈ 1.5)"
          }
        ],
        "formulas": [
          {
            "label": "Refractive Index Definition",
            "math": "n = \\frac{c}{v}",
            "desc": "Speed of light in material is v = c / n"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "opt_n1",
            "label": "Index n1",
            "min": 1.3,
            "max": 1.8,
            "step": 0.05,
            "val": 1.5,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "w6-p1",
            "title": "Problem 1: Speed of Light in Crown Glass",
            "statement": "Crown glass has n = 1.50. What is the speed of light in this glass?",
            "options": [
              {
                "id": "a",
                "label": "A) 2.00 × 10⁸ m/s (c / n)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 3.00 × 10⁸ m/s",
                "correct": false
              }
            ],
            "solution": [
              "v = c / n = 3.0e8 / 1.50 = 2.0e8 m/s."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-07",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "7. Snell's Law of Refraction (n_1 sin θ_1 = n_2 sin θ_2)",
        "topic": "Ray Optics",
        "summary": "Predicting the exact bending angle of light across dielectric boundaries.",
        "scenario": "Camera lens design eliminating chromatic aberration and geometric distortion.",
        "intuition": "By Fermat's Principle of Least Time, light takes the quickest path between two points. Across an interface, n_1 sin(θ_1) = n_2 sin(θ_2).",
        "notation": [
          {
            "sym": "θ_1, θ_2",
            "name": "Incident & Refracted Angles",
            "meaning": "Measured relative to surface normal"
          }
        ],
        "formulas": [
          {
            "label": "Snell's Law",
            "math": "n_1 · \\sin\\theta_1 = n_2 · \\sin\\theta_2",
            "desc": "Refraction across boundary"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "opt_angle",
            "label": "Incident Angle θ1 (°)",
            "min": 0,
            "max": 80,
            "step": 5,
            "val": 30,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "w7-p1",
            "title": "Problem 1: Refraction into Water",
            "statement": "Light passes from air (n1 = 1.0) into water (n2 = 1.33) at θ1 = 30°. What is angle θ2?",
            "options": [
              {
                "id": "a",
                "label": "A) 22.1 degrees",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 45.0 degrees",
                "correct": false
              }
            ],
            "solution": [
              "sin θ2 = (1.0 · sin 30°) / 1.33 = 0.50 / 1.33 = 0.3759 => θ2 = 22.08°."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-08",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "8. Critical Angle & Total Internal Reflection (TIR)",
        "topic": "Fiber Optics",
        "summary": "Trapping 100% of light inside glass strands across oceans.",
        "scenario": "Medical endoscopes and high-speed transoceanic internet data cables.",
        "intuition": "When light travels from a denser medium (n1) toward a rarer medium (n2), beyond the critical angle θ_c = arcsin(n2 / n1), refraction ceases completely and 100.0% of light reflects internally.",
        "notation": [
          {
            "sym": "θ_c",
            "name": "Critical Angle",
            "meaning": "θ_c = arcsin(n2 / n1)"
          }
        ],
        "formulas": [
          {
            "label": "Critical Angle Formula",
            "math": "\\theta_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right)",
            "desc": "Only valid when n1 > n2"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "opt_n1",
            "label": "Core n1",
            "min": 1.4,
            "max": 1.7,
            "step": 0.02,
            "val": 1.5,
            "unit": ""
          },
          {
            "id": "opt_n2",
            "label": "Clad n2",
            "min": 1.3,
            "max": 1.5,
            "step": 0.02,
            "val": 1.4,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "w8-p1",
            "title": "Problem 1: Fiber Critical Angle",
            "statement": "A fiber core has n1 = 1.50 and cladding has n2 = 1.40. What is critical angle θ_c?",
            "options": [
              {
                "id": "a",
                "label": "A) 68.96 degrees",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 45.0 degrees",
                "correct": false
              }
            ],
            "solution": [
              "θ_c = arcsin(1.40 / 1.50) = arcsin(0.9333) = 68.96°."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-09",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "9. Diffraction & Interference: Wave Nature of Light",
        "topic": "Wave Interference",
        "summary": "Light waves interfering to create bright and dark fringe bands.",
        "scenario": "Anti-reflective optical coatings on smartphone camera lenses cancelling unwanted surface reflections.",
        "intuition": "When waves pass through narrow slits, they bend (diffraction) and interfere constructively (bright fringes) or destructively (dark fringes): d sin θ = m λ.",
        "notation": [
          {
            "sym": "m",
            "name": "Fringe Order",
            "meaning": "Integer m = 0, ±1, ±2..."
          }
        ],
        "formulas": [
          {
            "label": "Double Slit Interference",
            "math": "d · \\sin\\theta = m · \\lambda",
            "desc": "Constructive interference condition"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "opt_angle",
            "label": "Angle",
            "min": 10,
            "max": 80,
            "step": 5,
            "val": 45,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "w9-p1",
            "title": "Problem 1: Fringe Spacing Effect",
            "statement": "In a double-slit experiment, increasing slit separation d causes fringe spacing to:",
            "options": [
              {
                "id": "a",
                "label": "A) Decrease (fringes pack closer together)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Increase",
                "correct": false
              }
            ],
            "solution": [
              "Fringe spacing y = (λ · L) / d is inversely proportional to slit separation d."
            ]
          }
        ]
      },
      {
        "id": "waves_optics-10",
        "trackId": "waves_optics",
        "trackTitle": "Sound, Waves & Optics",
        "trackIcon": "🌊",
        "title": "10. Light Attenuation & Optical Link Budgets (dB)",
        "topic": "Fiber Telecommunications",
        "summary": "Calculating signal decay in glass per kilometer.",
        "scenario": "Undersea fiber cables requiring erbium-doped optical amplifiers every 70 km to restore power.",
        "intuition": "Light attenuation in silica fiber is measured in dB/km (typically 0.20 dB/km at 1550 nm). Total loss in dB equals unit loss multiplied by distance.",
        "notation": [
          {
            "sym": "dB/km",
            "name": "Attenuation Rate",
            "meaning": "Loss rate per kilometer"
          }
        ],
        "formulas": [
          {
            "label": "Fiber Power Loss",
            "math": "P_{loss}(dB) = \\alpha · L_{km}",
            "desc": "Linear loss in decibel space"
          }
        ],
        "simType": "sound_optics",
        "controls": [
          {
            "id": "opt_n1",
            "label": "Index n",
            "min": 1.4,
            "max": 1.6,
            "step": 0.05,
            "val": 1.48,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "w10-p1",
            "title": "Problem 1: 50 km Fiber Loss",
            "statement": "A fiber with 0.20 dB/km loss runs 50 km. What is total power attenuation?",
            "options": [
              {
                "id": "a",
                "label": "A) 10.0 dB loss (Leaves 10% of transmitted power)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 50 dB loss",
                "correct": false
              }
            ],
            "solution": [
              "Loss = 0.20 dB/km · 50 km = 10.0 dB. 10 dB loss leaves 10% of original optical power."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "quantum",
    "title": "Quantum Theory & Nanotechnology",
    "icon": "⚛️",
    "badge": "Nanoscale",
    "description": "Photons, de Broglie matter waves, quantum tunneling in flash SSDs, and semiconductor bandgaps.",
    "capstone": {
      "id": "capstone-quantum",
      "trackId": "quantum",
      "title": "Capstone Project: 3D NAND Flash Memory Floating-Gate Sizer",
      "scenario": "Size the silicon dioxide tunnel oxide thickness (in nanometers) and programming write voltage V_pgm to guarantee Fowler-Nordheim electron tunneling in <100 µs while maintaining 10-year data retention.",
      "targetMetrics": [
        {
          "label": "Write Programming Time",
          "req": "<= 100 µs"
        },
        {
          "label": "10-Year Leakage Retention",
          "req": ">= 99.5%"
        },
        {
          "label": "Oxide Breakdown Margin",
          "req": ">= 25%"
        }
      ],
      "controls": [
        {
          "id": "cap_q_tox",
          "label": "Tunnel Oxide Width (nm)",
          "min": 6.0,
          "max": 12.0,
          "step": 0.2,
          "val": 8.4,
          "unit": "nm"
        },
        {
          "id": "cap_q_vpgm",
          "label": "Write Voltage V_pgm (V)",
          "min": 12,
          "max": 22,
          "step": 0.5,
          "val": 17.0,
          "unit": "V"
        }
      ]
    },
    "lessons": [
      {
        "id": "quantum-01",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "1. Blackbody Radiation & Planck's Quantum of Action",
        "topic": "Quantum Dawn",
        "summary": "Why classical physics predicted an 'Ultraviolet Catastrophe' and failed.",
        "scenario": "Incandescent light bulbs and infrared thermal night vision cameras.",
        "intuition": "Classical physics predicted vibrating atoms emit infinite ultraviolet energy. Max Planck resolved the crisis in 1900 by postulating that energy is emitted in discrete packets: E = h · f.",
        "notation": [
          {
            "sym": "h",
            "name": "Planck's Constant",
            "meaning": "6.626 × 10⁻³⁴ J·s"
          }
        ],
        "formulas": [
          {
            "label": "Planck's Energy Quantum",
            "math": "E = h · f",
            "desc": "Discrete energy packets"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_particle_energy",
            "label": "Photon Energy (eV)",
            "min": 1,
            "max": 5,
            "step": 0.1,
            "val": 2.5,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q1-p1",
            "title": "Problem 1: Planck's Hypothesis",
            "statement": "What was Max Planck's revolutionary hypothesis in 1900?",
            "options": [
              {
                "id": "a",
                "label": "A) Energy is emitted in discrete packets (quanta) E = h·f",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Light has infinite speed",
                "correct": false
              }
            ],
            "solution": [
              "Planck resolved the ultraviolet catastrophe by postulating energy quantization E = n · h · f."
            ]
          }
        ]
      },
      {
        "id": "quantum-02",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "2. The Photoelectric Effect: Light as Photons (E = hf)",
        "topic": "Photons",
        "summary": "Why dim UV light ejects electrons while blinding red light does nothing.",
        "scenario": "Solar panels converting sunlight photons directly into electric current.",
        "intuition": "Einstein proved light is made of particles called photons. An electron is ejected only if a single photon has energy hf exceeding the material's work function Φ: K_max = hf - Φ.",
        "notation": [
          {
            "sym": "Φ",
            "name": "Work Function",
            "meaning": "Minimum energy to free an electron (eV)"
          }
        ],
        "formulas": [
          {
            "label": "Photoelectric Equation",
            "math": "K_{max} = h · f - \\Phi",
            "desc": "Electron kinetic energy"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_particle_energy",
            "label": "Energy E",
            "min": 1,
            "max": 5,
            "step": 0.1,
            "val": 3.0,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q2-p1",
            "title": "Problem 1: Green Photon Energy",
            "statement": "What is the energy of a green photon at f = 5.5 × 10¹⁴ Hz (h = 6.626×10⁻³⁴ J·s)?",
            "options": [
              {
                "id": "a",
                "label": "A) 3.64 × 10⁻¹⁹ Joules (2.28 eV)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 10 Joules",
                "correct": false
              }
            ],
            "solution": [
              "E = 6.626e-34 · 5.5e14 = 3.644e-19 J = 2.275 eV."
            ]
          }
        ]
      },
      {
        "id": "quantum-03",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "3. de Broglie Matter Waves (λ = h/p)",
        "topic": "Wave Mechanics",
        "summary": "Every moving particle with momentum p has an associated wave nature.",
        "scenario": "Why heavy baseballs don't exhibit visible diffraction while light electrons do.",
        "intuition": "Louis de Broglie proposed that matter has wave properties: λ = h / p = h / (mv). Fast electrons have picometer wavelengths, enabling atomic-resolution electron microscopy.",
        "notation": [
          {
            "sym": "λ",
            "name": "de Broglie Wavelength",
            "meaning": "λ = h / p"
          }
        ],
        "formulas": [
          {
            "label": "de Broglie Wavelength Formula",
            "math": "\\lambda = \\frac{h}{p} = \\frac{h}{m · v}",
            "desc": "Matter wave relationship"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_particle_energy",
            "label": "Electron Energy",
            "min": 1,
            "max": 5,
            "step": 0.1,
            "val": 3.5,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q3-p1",
            "title": "Problem 1: Wavelength vs Velocity",
            "statement": "As a particle accelerates to higher velocity, what happens to its de Broglie wavelength?",
            "options": [
              {
                "id": "a",
                "label": "A) Wavelength shrinks (λ = h / mv)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Wavelength expands",
                "correct": false
              }
            ],
            "solution": [
              "Because velocity is in the denominator, faster momentum creates shorter wavelengths."
            ]
          }
        ]
      },
      {
        "id": "quantum-04",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "4. Electron Microscopy: Picometer Resolution Limits",
        "topic": "Atomic Imaging",
        "summary": "Using high-speed electrons with picometer wavelengths to image individual atoms.",
        "scenario": "Inspecting sub-3nm semiconductor transistors in computer chip foundries.",
        "intuition": "The Abbe diffraction resolution limit is proportional to wavelength. A 100 keV electron has wavelength λ ≈ 3.7 picometers (~100,000× smaller than green light), resolving atomic crystal lattices.",
        "notation": [
          {
            "sym": "d_{min}",
            "name": "Resolution Limit",
            "meaning": "Smallest resolvable detail: ~λ / 2"
          }
        ],
        "formulas": [
          {
            "label": "Diffraction Resolution Limit",
            "math": "d_{min} \\approx \\frac{\\lambda}{2 · NA}",
            "desc": "Proportional to wavelength"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_particle_energy",
            "label": "Beam Energy (eV)",
            "min": 1,
            "max": 5,
            "step": 0.2,
            "val": 3.8,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q4-p1",
            "title": "Problem 1: Why Electron Microscopes Win",
            "statement": "Why can an electron microscope resolve individual atoms while optical microscopes cannot?",
            "options": [
              {
                "id": "a",
                "label": "A) 100 keV electrons have wavelengths ~100,000× smaller than visible photons",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Electrons are transparent",
                "correct": false
              }
            ],
            "solution": [
              "Diffraction resolution is limited by wavelength; electron wavelengths are in picometers."
            ]
          }
        ]
      },
      {
        "id": "quantum-05",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "5. Heisenberg Uncertainty Principle (Δx · Δp >= ħ/2)",
        "topic": "Quantum Limits",
        "summary": "You cannot simultaneously know both position and momentum with arbitrary precision.",
        "scenario": "Why atomic electrons do not spiral into the positive nucleus and collapse the atom.",
        "intuition": "Confining a particle to a tiny spatial region Δx forces an unavoidable spread in momentum Δp >= ħ / (2 Δx). Zero-point motion prevents atomic collapse.",
        "notation": [
          {
            "sym": "ħ",
            "name": "Reduced Planck Constant",
            "meaning": "ħ = h / 2π = 1.055 × 10⁻³⁴ J·s"
          }
        ],
        "formulas": [
          {
            "label": "Heisenberg Uncertainty Principle",
            "math": "\\Delta x · \\Delta p \\ge \\frac{\\hbar}{2}",
            "desc": "Fundamental quantum trade-off"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_barrier_width",
            "label": "Confinement Width (nm)",
            "min": 0.5,
            "max": 4.0,
            "step": 0.1,
            "val": 1.5,
            "unit": "nm"
          }
        ],
        "problems": [
          {
            "id": "q5-p1",
            "title": "Problem 1: Confining an Electron",
            "statement": "If an electron is squeezed into a tiny 0.1 nm space, what happens to its momentum uncertainty?",
            "options": [
              {
                "id": "a",
                "label": "A) Momentum uncertainty must be large, creating high zero-point kinetic energy",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Momentum drops to zero",
                "correct": false
              }
            ],
            "solution": [
              "Confinement in space (tiny Δx) forces a high spread in momentum (large Δp)."
            ]
          }
        ]
      },
      {
        "id": "quantum-06",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "6. Schrödinger's Wave Equation & Probability Density",
        "topic": "Wavefunctions",
        "summary": "The fundamental dynamic equation governing quantum states over time.",
        "scenario": "Calculating electron orbital shapes (s, p, d, f) in chemistry and semiconductor physics.",
        "intuition": "The complex wavefunction Ψ(x,t) satisfies iħ (∂Ψ/∂t) = Ĥ Ψ. Max Born proved that |Ψ(x)|² represents the probability density of finding the particle at that location.",
        "notation": [
          {
            "sym": "|Ψ|²",
            "name": "Probability Density",
            "meaning": "Probability per unit volume"
          }
        ],
        "formulas": [
          {
            "label": "Time-Dependent Schrödinger Eq",
            "math": "i\\hbar · \\frac{\\partial \\Psi}{\\partial t} = \\hat{H} · \\Psi",
            "desc": "Quantum state evolution"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_particle_energy",
            "label": "Energy E (eV)",
            "min": 1,
            "max": 5,
            "step": 0.1,
            "val": 3.5,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q6-p1",
            "title": "Problem 1: Meaning of |Ψ|²",
            "statement": "What does |Ψ(x)|² physically represent in quantum mechanics?",
            "options": [
              {
                "id": "a",
                "label": "A) The probability density of finding the particle at position x",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Electric charge in Coulombs",
                "correct": false
              }
            ],
            "solution": [
              "Max Born's statistical interpretation: square magnitude of wavefunction gives probability density."
            ]
          }
        ]
      },
      {
        "id": "quantum-07",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "7. Quantum Tunneling Through Potential Barriers",
        "topic": "Wave Penetration",
        "summary": "Particles teleporting through energy barriers higher than their kinetic energy.",
        "scenario": "Nuclear fusion inside the Sun powering all life on Earth via proton tunneling.",
        "intuition": "When a wavefunction strikes a potential energy barrier higher than its energy (V_0 > E), it does not bounce back instantly; it decays exponentially inside: T ≈ exp(-2α a).",
        "notation": [
          {
            "sym": "T",
            "name": "Tunneling Probability",
            "meaning": "Transmission coefficient (0 to 1)"
          }
        ],
        "formulas": [
          {
            "label": "Tunneling Transmission Probability",
            "math": "T \\approx \\exp\\left(-2 · a · \\sqrt{\\frac{2m(V_0 - E)}{\\hbar^2}}\\right)",
            "desc": "Exponential decay with barrier width a"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_barrier_width",
            "label": "Barrier Width a (nm)",
            "min": 0.5,
            "max": 4.0,
            "step": 0.1,
            "val": 1.8,
            "unit": "nm"
          },
          {
            "id": "q_barrier_height",
            "label": "Barrier Height V0 (eV)",
            "min": 2,
            "max": 8,
            "step": 0.2,
            "val": 5.0,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q7-p1",
            "title": "Problem 1: Doubling Barrier Width",
            "statement": "What happens to tunneling probability T when barrier width 'a' is doubled?",
            "options": [
              {
                "id": "a",
                "label": "A) Tunneling probability drops exponentially by orders of magnitude",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Drops by 50%",
                "correct": false
              }
            ],
            "solution": [
              "T ≈ exp(-2α a). Because 'a' is in the exponent, doubling width crushes tunneling exponentially."
            ]
          }
        ]
      },
      {
        "id": "quantum-08",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "8. Flash Memory & Fowler-Nordheim Tunneling",
        "topic": "Nanoscale Storage",
        "summary": "How solid-state drives store terabytes of data without moving parts.",
        "scenario": "Injecting electrons across an 8nm oxide barrier into a floating gate to store bits 0 and 1.",
        "intuition": "Applying a high programming voltage (~15V) bends the triangular energy barrier, allowing electrons to tunnel into the floating gate. At 0V read bias, the barrier is wide enough to trap charge for 10 years.",
        "notation": [
          {
            "sym": "V_{pgm}",
            "name": "Programming Voltage",
            "meaning": "High write bias (~15–20V)"
          }
        ],
        "formulas": [
          {
            "label": "Fowler-Nordheim Current",
            "math": "J_{FN} = A · E_{ox}^2 · e^{-\\frac{B}{E_{ox}}}",
            "desc": "Field-emission tunneling current density"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_barrier_width",
            "label": "Oxide Width (nm)",
            "min": 0.5,
            "max": 3.0,
            "step": 0.1,
            "val": 1.2,
            "unit": "nm"
          }
        ],
        "problems": [
          {
            "id": "q8-p1",
            "title": "Problem 1: 10-Year Data Retention",
            "statement": "In SSD flash cells, how are trapped electrons kept from leaking away for 10 years?",
            "options": [
              {
                "id": "a",
                "label": "A) At 0V bias, the barrier is thick enough that room-temp tunneling is essentially zero",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Continuous battery power is required",
                "correct": false
              }
            ],
            "solution": [
              "At 0V read bias, the barrier is wide enough that tunneling probability is negligible, preserving data without power."
            ]
          }
        ]
      },
      {
        "id": "quantum-09",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "9. Semiconductor Band Theory: Valence vs Conduction",
        "topic": "Solid State Physics",
        "summary": "Insulators, metals, and semiconductors separated by energy bandgaps.",
        "scenario": "Why pure silicon is an insulator at 0 Kelvin and becomes conductive when doped with phosphorus or boron.",
        "intuition": "Electrons reside in the Valence Band. Conduction occurs when electrons jump across the Energy Bandgap E_g into the Conduction Band. Silicon has E_g = 1.12 eV.",
        "notation": [
          {
            "sym": "E_g",
            "name": "Energy Bandgap",
            "meaning": "Energy gap between valence and conduction (eV)"
          }
        ],
        "formulas": [
          {
            "label": "Intrinsic Carrier Density",
            "math": "n_i \\propto T^{3/2} · e^{-\\frac{E_g}{2kT}}",
            "desc": "Exponential thermal carrier excitation"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_particle_energy",
            "label": "Energy Level",
            "min": 0.5,
            "max": 4.5,
            "step": 0.1,
            "val": 3.2,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q9-p1",
            "title": "Problem 1: Silicon Bandgap",
            "statement": "What is the energy bandgap of silicon at room temperature?",
            "options": [
              {
                "id": "a",
                "label": "A) 1.12 eV",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 10.5 eV",
                "correct": false
              }
            ],
            "solution": [
              "Silicon has an indirect bandgap of ~1.12 eV, making it ideal for room-temperature electronic switches."
            ]
          }
        ]
      },
      {
        "id": "quantum-10",
        "trackId": "quantum",
        "trackTitle": "Quantum Theory & Nanotechnology",
        "trackIcon": "⚛️",
        "title": "10. LEDs & Photovoltaics: Bandgap Engineering",
        "topic": "Optoelectronics",
        "summary": "Converting electrons directly into specific colors of light: E_g = hc/λ.",
        "scenario": "Blue Gallium Nitride (GaN) LEDs winning the 2014 Nobel Prize in Physics and enabling modern white LED lighting.",
        "intuition": "When an electron falls from the conduction band into a valence hole, it emits a single photon of energy E = E_g. Tuning the alloy ratio (e.g. InGaN) changes the color from red to blue.",
        "notation": [
          {
            "sym": "E_g = hc/λ",
            "name": "LED Emission Law",
            "meaning": "Photon wavelength set by bandgap"
          }
        ],
        "formulas": [
          {
            "label": "LED Wavelength Relation",
            "math": "\\lambda = \\frac{h · c}{E_g} \\approx \\frac{1240 \\text{ eV}\\cdot\\text{nm}}{E_g}",
            "desc": "Direct bandgap light emission"
          }
        ],
        "simType": "quantum_barrier",
        "controls": [
          {
            "id": "q_particle_energy",
            "label": "Bandgap E_g (eV)",
            "min": 1.2,
            "max": 3.5,
            "step": 0.1,
            "val": 1.9,
            "unit": "eV"
          }
        ],
        "problems": [
          {
            "id": "q10-p1",
            "title": "Problem 1: Sizing Red LED Bandgap",
            "statement": "A red LED emits light at λ = 650 nm. What semiconductor bandgap E_g is required?",
            "options": [
              {
                "id": "a",
                "label": "A) 1.91 eV (1240 / 650)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 0.50 eV",
                "correct": false
              }
            ],
            "solution": [
              "E_g = 1240 / 650 nm = 1.908 eV ≈ 1.91 eV."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "mechanisms",
    "title": "Mechanisms, Kinematics & Linkages",
    "icon": "⚙️",
    "badge": "Machine Design",
    "description": "Degrees of freedom, four-bar linkages, Grashof condition, slider-cranks, and epicyclic planetary gears.",
    "capstone": {
      "id": "capstone-mechanisms",
      "trackId": "mechanisms",
      "title": "Capstone Project: Dual-Ratio Robotic Arm Actuator & Planetary Gearbox",
      "scenario": "Design a robotic elbow joint combining a 4-bar toggle clamping linkage with an epicyclic planetary speed reduction stage (5:1 ratio) to lift 25 kg with minimum actuator motor mass.",
      "targetMetrics": [
        {
          "label": "Total Gear Reduction",
          "req": "5.0 : 1"
        },
        {
          "label": "Toggle Clamping Force",
          "req": ">= 450 N"
        },
        {
          "label": "Grashof Full Rotation",
          "req": "Class I Satisfied"
        }
      ],
      "controls": [
        {
          "id": "cap_mech_ns",
          "label": "Sun Teeth N_s",
          "min": 12,
          "max": 32,
          "step": 2,
          "val": 20,
          "unit": "teeth"
        },
        {
          "id": "cap_mech_nr",
          "label": "Ring Teeth N_r",
          "min": 48,
          "max": 120,
          "step": 4,
          "val": 80,
          "unit": "teeth"
        }
      ]
    },
    "lessons": [
      {
        "id": "mechanisms-01",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "1. Degrees of Freedom (Mobility) & Grübler's Criterion",
        "topic": "Mobility Analysis",
        "summary": "M = 3(N-1) - 2j_1 - j_2: mathematically predicting if a mechanism moves or locks up.",
        "scenario": "Robotic arm design ensuring each servo motor controls exactly 1 independent degree of freedom.",
        "intuition": "Grübler's formula calculates the independent inputs needed to uniquely position every link. A standard 4-bar has N = 4 links and j_1 = 4 revolute pin joints: M = 3(3) - 2(4) = 1 DOF.",
        "notation": [
          {
            "sym": "M",
            "name": "Mobility (DOF)",
            "meaning": "Degrees of freedom"
          },
          {
            "sym": "N",
            "name": "Number of Links",
            "meaning": "Rigid bodies including ground"
          },
          {
            "sym": "j_1",
            "name": "1-DOF Joints",
            "meaning": "Pins and sliders that remove 2 DOF"
          }
        ],
        "formulas": [
          {
            "label": "Grübler-Kutzbach Formula (2D)",
            "math": "M = 3 · (N - 1) - 2 · j_1 - j_2",
            "desc": "Planar mechanism mobility"
          }
        ],
        "simType": "fourbar_linkage",
        "controls": [
          {
            "id": "fb_crank_a",
            "label": "Crank a",
            "min": 20,
            "max": 80,
            "step": 2,
            "val": 40,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m1-p1",
            "title": "Problem 1: Calculating 4-Bar Mobility",
            "statement": "A mechanism has N = 4 links and j_1 = 4 pin joints. What is its mobility M?",
            "options": [
              {
                "id": "a",
                "label": "A) M = 1 DOF (One motor controls the full motion)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) M = 0 (Rigid locked truss)",
                "correct": false
              }
            ],
            "solution": [
              "M = 3(4 - 1) - 2(4) = 9 - 8 = 1 DOF."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-02",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "2. Planar Kinematic Pairs: Lower vs Higher Joints",
        "topic": "Joint Mechanics",
        "summary": "Pin hinges and sliding blocks (lower pairs) vs rolling cams and gear teeth (higher pairs).",
        "scenario": "Selecting durable revolute pin bushings that withstand 100,000 hours of heavy construction excavator abuse.",
        "intuition": "Lower pairs contact across surface areas (pins, sliding pistons), distributing mechanical contact pressure. Higher pairs contact along lines or points (cam lobes, meshing gears), creating intense Hertzian contact stress.",
        "notation": [
          {
            "sym": "j_1",
            "name": "Lower Pair",
            "meaning": "Area contact, removes 2 DOF"
          },
          {
            "sym": "j_2",
            "name": "Higher Pair",
            "meaning": "Point/line contact, removes 1 DOF"
          }
        ],
        "formulas": [
          {
            "label": "Joint Constraint Balance",
            "math": "\\Delta \\text{DOF} = -2 · j_1 - 1 · j_2",
            "desc": "Degrees of freedom removed by kinematic pairs"
          }
        ],
        "simType": "fourbar_linkage",
        "controls": [
          {
            "id": "fb_coupler_b",
            "label": "Coupler b",
            "min": 60,
            "max": 180,
            "step": 5,
            "val": 120,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m2-p1",
            "title": "Problem 1: Revolute Pin Joint Constraint",
            "statement": "How many degrees of freedom does a standard pin hinge remove in 2D?",
            "options": [
              {
                "id": "a",
                "label": "A) Removes 2 DOF (allows only rotation, prevents X and Y translation)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Removes 1 DOF",
                "correct": false
              }
            ],
            "solution": [
              "A pin joint prevents X and Y translation, leaving only 1 rotational DOF."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-03",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "3. The Four-Bar Linkage: Anatomy & Inversions",
        "topic": "Four-Bar Basics",
        "summary": "Four rigid metal bars pinned together creating diverse motion trajectories.",
        "scenario": "Automobile hood hinge linkages that lift and slide forward simultaneously to clear windshield wipers.",
        "intuition": "The 4 links are: Ground (fixed base), Crank (input), Rocker (output), and Coupler (connecting floating link). Grounding different links creates 4 kinematic inversions.",
        "notation": [
          {
            "sym": "s, l, p, q",
            "name": "Link Lengths",
            "meaning": "s = shortest, l = longest, p & q = intermediate"
          }
        ],
        "formulas": [
          {
            "label": "Four-Bar Loop Closure",
            "math": "\\mathbf{r}_1 + \\mathbf{r}_2 + \\mathbf{r}_3 + \\mathbf{r}_4 = 0",
            "desc": "Vector loop equation"
          }
        ],
        "simType": "fourbar_linkage",
        "controls": [
          {
            "id": "fb_crank_a",
            "label": "Crank a",
            "min": 20,
            "max": 70,
            "step": 2,
            "val": 40,
            "unit": "mm"
          },
          {
            "id": "fb_ground_d",
            "label": "Ground d",
            "min": 80,
            "max": 200,
            "step": 5,
            "val": 140,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m3-p1",
            "title": "Problem 1: Identifying the Coupler Link",
            "statement": "In a four-bar linkage, which link is the 'Coupler'?",
            "options": [
              {
                "id": "a",
                "label": "A) The floating link opposite the fixed ground base connecting input and output",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) The motor shaft",
                "correct": false
              }
            ],
            "solution": [
              "The coupler floats between the crank and rocker, tracing complex coupler curves."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-04",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "4. Grashof's Theorem: s + l <= p + q",
        "topic": "Continuous Rotation",
        "summary": "Predicting whether any link can spin a full 360° without jamming.",
        "scenario": "Windshield wiper linkages converting continuous motor spinning into smooth back-and-forth wiping arcs.",
        "intuition": "If the sum of the shortest link 's' and longest link 'l' is less than or equal to the sum of the other two links (s + l <= p + q), at least one link can rotate 360° continuously (Grashof Class I).",
        "notation": [
          {
            "sym": "s + l <= p + q",
            "name": "Grashof Criterion",
            "meaning": "Inequality guaranteeing full rotatability"
          }
        ],
        "formulas": [
          {
            "label": "Grashof Inequality",
            "math": "s + l \\le p + q",
            "desc": "Class I allows continuous 360° rotation"
          }
        ],
        "simType": "fourbar_linkage",
        "controls": [
          {
            "id": "fb_crank_a",
            "label": "Shortest s (mm)",
            "min": 20,
            "max": 60,
            "step": 2,
            "val": 35,
            "unit": "mm"
          },
          {
            "id": "fb_ground_d",
            "label": "Longest l (mm)",
            "min": 80,
            "max": 200,
            "step": 5,
            "val": 140,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m4-p1",
            "title": "Problem 1: Testing Grashof Criterion",
            "statement": "Links are: s = 30mm, l = 100mm, p = 60mm, q = 80mm. Is it Grashof?",
            "options": [
              {
                "id": "a",
                "label": "A) Yes (30 + 100 = 130 <= 60 + 80 = 140; continuous rotation allowed)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) No, it jams",
                "correct": false
              }
            ],
            "solution": [
              "s + l = 130 <= p + q = 140. Grashof Class I."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-05",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "5. Transmission Angle & Mechanical Advantage",
        "topic": "Force Transmission",
        "summary": "Why transmission angle must stay between 45° and 135° to prevent jamming.",
        "scenario": "Vise-grip locking pliers multiplying hand grip force by 20× near toggle singularity.",
        "intuition": "The transmission angle μ between coupler and output rocker dictates force efficiency. If μ drops below 40°, pin friction causes severe binding. Near 180°, mechanical advantage approaches infinity (toggle mechanism).",
        "notation": [
          {
            "sym": "μ",
            "name": "Transmission Angle",
            "meaning": "Angle between coupler and rocker (target 90°)"
          },
          {
            "sym": "MA",
            "name": "Mechanical Advantage",
            "meaning": "F_out / F_in"
          }
        ],
        "formulas": [
          {
            "label": "Mechanical Advantage",
            "math": "MA = \\frac{F_{out}}{F_{in}} = \\frac{\\tau_{out} · \\omega_{in}}{\\tau_{in} · \\omega_{out}}",
            "desc": "Inversely proportional to velocity ratio"
          }
        ],
        "simType": "fourbar_linkage",
        "controls": [
          {
            "id": "fb_rocker_c",
            "label": "Rocker c",
            "min": 50,
            "max": 160,
            "step": 5,
            "val": 90,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m5-p1",
            "title": "Problem 1: Toggle Force Multiplication",
            "statement": "What happens to mechanical advantage as a toggle mechanism approaches a straight 180° line?",
            "options": [
              {
                "id": "a",
                "label": "A) Mechanical advantage approaches infinity!",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Drops to zero",
                "correct": false
              }
            ],
            "solution": [
              "Near 180°, output velocity approaches zero, so output force approaches infinity!"
            ]
          }
        ]
      },
      {
        "id": "mechanisms-06",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "6. Slider-Crank Kinematics: Piston Stroke (S = 2r)",
        "topic": "Piston Engines",
        "summary": "Converting rotary crankshaft motion into reciprocating linear piston motion.",
        "scenario": "Internal combustion car engines and pneumatic air compressors.",
        "intuition": "A rotating crank of radius r drives a connecting rod of length L. Piston travel between Top Dead Center (TDC) and Bottom Dead Center (BDC) is exactly Stroke S = 2 · r.",
        "notation": [
          {
            "sym": "r",
            "name": "Crank Radius",
            "meaning": "Half the piston stroke (mm)"
          },
          {
            "sym": "S",
            "name": "Total Stroke",
            "meaning": "S = 2 · r (mm)"
          }
        ],
        "formulas": [
          {
            "label": "Piston Stroke Formula",
            "math": "S = 2 · r",
            "desc": "Distance between TDC and BDC"
          }
        ],
        "simType": "planetary_slider",
        "controls": [
          {
            "id": "pl_crank_r",
            "label": "Crank Radius r",
            "min": 20,
            "max": 70,
            "step": 2,
            "val": 42,
            "unit": "mm"
          },
          {
            "id": "pl_rod_l",
            "label": "Rod Length L",
            "min": 100,
            "max": 220,
            "step": 5,
            "val": 140,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m6-p1",
            "title": "Problem 1: Calculating Engine Stroke",
            "statement": "An engine crankshaft has a crank radius of r = 42 mm. What is the piston stroke S?",
            "options": [
              {
                "id": "a",
                "label": "A) S = 84 mm (TDC to BDC)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) S = 42 mm",
                "correct": false
              }
            ],
            "solution": [
              "Stroke S = 2 · r = 2 · 42 = 84 mm."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-07",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "7. Connecting Rod Obliquity & Secondary Inertial Balancing",
        "topic": "Engine Dynamics",
        "summary": "Why pistons accelerate faster near TDC than near BDC, creating secondary shake.",
        "scenario": "Inline 4-cylinder engines requiring twin counter-rotating balance shafts spinning at 2× engine RPM.",
        "intuition": "Because the connecting rod tilts sideways (obliquity), piston motion is non-sinusoidal: x(θ) ≈ r(1 - cos θ) + (r²/4L)(1 - cos 2θ). The 2θ term creates an uncancelled secondary vertical shake in 4-cylinder engines.",
        "notation": [
          {
            "sym": "λ = r/L",
            "name": "Rod-to-Crank Ratio",
            "meaning": "Typically 0.25 to 0.35 in engines"
          }
        ],
        "formulas": [
          {
            "label": "Piston Acceleration",
            "math": "a(\\theta) \\approx r · \\omega^2 · \\left(\\cos\\theta + \\frac{r}{L} · \\cos 2\\theta\\right)",
            "desc": "Primary and secondary acceleration components"
          }
        ],
        "simType": "planetary_slider",
        "controls": [
          {
            "id": "pl_crank_r",
            "label": "Crank Radius r",
            "min": 20,
            "max": 60,
            "step": 2,
            "val": 45,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m7-p1",
            "title": "Problem 1: Secondary Shake in Engines",
            "statement": "Why do 4-cylinder car engines suffer from secondary vertical vibration?",
            "options": [
              {
                "id": "a",
                "label": "A) The connecting rod angle causes pistons to accelerate faster near TDC than near BDC",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Spark plugs fire unevenly",
                "correct": false
              }
            ],
            "solution": [
              "Rod obliquity creates a secondary harmonic (cos 2θ) that causes a vertical shake at 2× engine speed."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-08",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "8. Cam & Follower Design: Eliminating Jerk",
        "topic": "Cam Profiles",
        "summary": "Why linear cam ramps slam and break, and why cycloidal profiles run smoothly.",
        "scenario": "High-RPM racing valve trains opening and closing valves 8,000 times per minute without valve float or bouncing.",
        "intuition": "Displacement, Velocity, Acceleration, and Jerk (SVAJ diagrams). Simple triangular or circular cams produce infinite spikes in jerk (da/dt), causing destructive pounding. Cycloidal cams ensure continuous acceleration with zero infinite jerk.",
        "notation": [
          {
            "sym": "j = da/dt",
            "name": "Jerk",
            "meaning": "Time rate of change of acceleration (m/s³)"
          }
        ],
        "formulas": [
          {
            "label": "Cycloidal Cam Lift",
            "math": "s(\\theta) = h · \\left[\\frac{\\theta}{\\beta} - \\frac{1}{2\\pi} · \\sin\\left(\\frac{2\\pi\\theta}{\\beta}\\right)\\right]",
            "desc": "Zero jerk at boundary transitions"
          }
        ],
        "simType": "planetary_slider",
        "controls": [
          {
            "id": "pl_crank_r",
            "label": "Crank Lift",
            "min": 20,
            "max": 60,
            "step": 2,
            "val": 35,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "m8-p1",
            "title": "Problem 1: Physical Meaning of Jerk",
            "statement": "In cam profile design, what does 'Jerk' physically measure?",
            "options": [
              {
                "id": "a",
                "label": "A) The time derivative of acceleration (da/dt), causing destructive impact shocks",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Maximum spring force",
                "correct": false
              }
            ],
            "solution": [
              "Jerk is the rate of change of acceleration; infinite jerk causes catastrophic mechanical pounding."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-09",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "9. Spur Gears: Pitch Circles, Module & Gear Ratios",
        "topic": "Gears Basics",
        "summary": "Pitch diameter, module m = d/N, pressure angle, and gear reduction ratios.",
        "scenario": "Industrial conveyor motor gearboxes trading high rotational speed for massive pulling torque.",
        "intuition": "Gears transmit rotation without slipping. The speed ratio is inversely proportional to tooth counts: ω_in / ω_out = N_gear / N_pinion. Torque multiplies by the exact same ratio.",
        "notation": [
          {
            "sym": "m = d/N",
            "name": "Gear Module",
            "meaning": "Pitch diameter divided by teeth (mm)"
          },
          {
            "sym": "N",
            "name": "Tooth Count",
            "meaning": "Number of gear teeth"
          }
        ],
        "formulas": [
          {
            "label": "Gear Speed & Torque Ratio",
            "math": "\\text{Ratio} = \\frac{\\omega_1}{\\omega_2} = \\frac{N_2}{N_1} = \\frac{\\tau_2}{\\tau_1}",
            "desc": "Conservation of mechanical power"
          }
        ],
        "simType": "planetary_slider",
        "controls": [
          {
            "id": "pl_sun_teeth",
            "label": "Pinion N1",
            "min": 12,
            "max": 30,
            "step": 1,
            "val": 15,
            "unit": "teeth"
          },
          {
            "id": "pl_ring_teeth",
            "label": "Gear N2",
            "min": 30,
            "max": 120,
            "step": 2,
            "val": 60,
            "unit": "teeth"
          }
        ],
        "problems": [
          {
            "id": "m9-p1",
            "title": "Problem 1: Gearbox Speed Reduction",
            "statement": "A 15-tooth pinion drives a 60-tooth gear. What is the gear ratio and speed reduction?",
            "options": [
              {
                "id": "a",
                "label": "A) Ratio 4:1 (Speed drops to 1/4, torque quadruples)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Ratio 2:1",
                "correct": false
              }
            ],
            "solution": [
              "Ratio = N_gear / N_pinion = 60 / 15 = 4.0:1."
            ]
          }
        ]
      },
      {
        "id": "mechanisms-10",
        "trackId": "mechanisms",
        "trackTitle": "Mechanisms, Kinematics & Linkages",
        "trackIcon": "⚙️",
        "title": "10. Planetary (Epicyclic) Gearboxes & Willis Speed Equation",
        "topic": "Epicyclic Transmissions",
        "summary": "Sun, planets, carrier, and ring gear speed relationships.",
        "scenario": "Automatic car transmissions and hybrid vehicle power-split drives (Toyota Prius).",
        "intuition": "A planetary set has 4 coaxial components: Sun (s), Planets (p), Carrier (c), and Ring (r). Governed by Willis equation: (ω_s - ω_c)/(ω_r - ω_c) = -N_r/N_s. Holding the ring gear fixed yields huge compact reduction: 1 + N_r/N_s.",
        "notation": [
          {
            "sym": "N_s, N_r",
            "name": "Sun & Ring Teeth",
            "meaning": "Must satisfy N_r = N_s + 2 N_p"
          }
        ],
        "formulas": [
          {
            "label": "Planetary Willis Ratio (Ring Fixed)",
            "math": "\\text{Ratio} = \\frac{\\omega_s}{\\omega_c} = 1 + \\frac{N_r}{N_s}",
            "desc": "Carrier output reduction ratio"
          }
        ],
        "simType": "planetary_slider",
        "controls": [
          {
            "id": "pl_sun_teeth",
            "label": "Sun Teeth N_s",
            "min": 12,
            "max": 36,
            "step": 2,
            "val": 25,
            "unit": "teeth"
          },
          {
            "id": "pl_ring_teeth",
            "label": "Ring Teeth N_r",
            "min": 48,
            "max": 120,
            "step": 4,
            "val": 75,
            "unit": "teeth"
          }
        ],
        "problems": [
          {
            "id": "m10-p1",
            "title": "Problem 1: Planetary Reduction Ratio",
            "statement": "With ring fixed (N_r = 75) and sun driven (N_s = 25), what is carrier reduction ratio?",
            "options": [
              {
                "id": "a",
                "label": "A) 4:1 reduction (1 + 75/25 = 4)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 3:1 reduction",
                "correct": false
              }
            ],
            "solution": [
              "Ratio = 1 + N_r / N_s = 1 + (75 / 25) = 1 + 3 = 4:1."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "vehicle",
    "title": "Vehicle Dynamics & Chassis Engineering",
    "icon": "🏎️",
    "badge": "Automotive",
    "description": "Braking weight transfer, tire friction circle, cornering slip angle, understeer gradient, and suspension damping.",
    "capstone": {
      "id": "capstone-vehicle",
      "trackId": "vehicle",
      "title": "Capstone Project: Formula Student Race Car Suspension & Handling Setup",
      "scenario": "Tune front and rear spring rates, roll center heights, and anti-roll bar stiffness for a 220 kg race car to achieve a neutral-to-slight-understeer gradient (K_us = +0.5 deg/g) at 1.4g cornering.",
      "targetMetrics": [
        {
          "label": "Understeer Gradient K_us",
          "req": "+0.4 to +0.6 deg/g"
        },
        {
          "label": "Dynamic Braking Dive",
          "req": "<= 25 mm"
        },
        {
          "label": "Front/Rear Damping Ratio",
          "req": "0.65 - 0.70"
        }
      ],
      "controls": [
        {
          "id": "cap_veh_kfront",
          "label": "Front Spring k (N/mm)",
          "min": 25,
          "max": 80,
          "step": 5,
          "val": 45,
          "unit": "N/mm"
        },
        {
          "id": "cap_veh_krear",
          "label": "Rear Spring k (N/mm)",
          "min": 25,
          "max": 80,
          "step": 5,
          "val": 40,
          "unit": "N/mm"
        }
      ]
    },
    "lessons": [
      {
        "id": "vehicle-01",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "1. Longitudinal Traction Limits & Friction Circle",
        "topic": "Tire Mechanics",
        "summary": "Why tires can brake, corner, or accelerate, but cannot do 100% of both simultaneously.",
        "scenario": "ABS braking systems keeping tires right at peak slip ratio (~12%) for shortest stopping distance.",
        "intuition": "Tire grip is limited by Coulomb friction F_max = μ F_z. In combined maneuvers, the vector sum of longitudinal force F_x and lateral cornering force F_y cannot exceed the friction circle: F_x² + F_y² <= (μ F_z)².",
        "notation": [
          {
            "sym": "μ",
            "name": "Friction Coefficient",
            "meaning": "Tire-road grip factor (~1.0 for street, ~1.6 for racing slicks)"
          },
          {
            "sym": "F_z",
            "name": "Vertical Normal Load",
            "meaning": "Downward tire contact load (N)"
          }
        ],
        "formulas": [
          {
            "label": "Tire Friction Circle",
            "math": "F_x^2 + F_y^2 \\le (\\mu · F_z)^2",
            "desc": "Vector limit of tire traction"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_accel",
            "label": "Braking Accel (g)",
            "min": -1.0,
            "max": 1.0,
            "step": 0.05,
            "val": -0.6,
            "unit": "g"
          }
        ],
        "problems": [
          {
            "id": "v1-p1",
            "title": "Problem 1: Remaining Cornering Grip Under Braking",
            "statement": "If a tire uses 90% of its available traction for hard braking, what percentage is left for cornering?",
            "options": [
              {
                "id": "a",
                "label": "A) 43.6% (√(1 - 0.90²) = 0.436)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 10%",
                "correct": false
              }
            ],
            "solution": [
              "Friction circle: (0.90)² + (F_y)² = 1.0 => F_y = √(1 - 0.81) = √0.19 = 0.436 = 43.6%."
            ]
          }
        ]
      },
      {
        "id": "vehicle-02",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "2. Dynamic Weight Transfer Under Braking (ΔW = m·a·h/L)",
        "topic": "Braking Dynamics",
        "summary": "Why sports cars dive under braking and why front brakes do 70% of the stopping work.",
        "scenario": "Brake bias proportioning valves preventing premature rear tire lockup and catastrophic spin-outs.",
        "intuition": "Deceleration a_x creates an inertial moment about the vehicle CG. This transfers vertical load from rear axle to front axle: ΔW = (m a_x h) / L. A lower CG height h minimizes weight transfer.",
        "notation": [
          {
            "sym": "ΔW",
            "name": "Dynamic Weight Transfer",
            "meaning": "Load transferred between axles (N)"
          },
          {
            "sym": "h",
            "name": "CG Height",
            "meaning": "Height of center of gravity above ground (m)"
          },
          {
            "sym": "L",
            "name": "Wheelbase",
            "meaning": "Axle-to-axle distance (m)"
          }
        ],
        "formulas": [
          {
            "label": "Longitudinal Weight Transfer Formula",
            "math": "\\Delta W = \\frac{m · a_x · h}{L}",
            "desc": "Transfers to front under braking"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_accel",
            "label": "Braking (g)",
            "min": -1.0,
            "max": 0,
            "step": 0.05,
            "val": -0.8,
            "unit": "g"
          },
          {
            "id": "veh_cg_h",
            "label": "CG Height h (m)",
            "min": 0.3,
            "max": 0.8,
            "step": 0.05,
            "val": 0.5,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "v2-p1",
            "title": "Problem 1: Front Axle Weight Transfer",
            "statement": "A 1,400 kg car with L = 2.6m and h = 0.5m brakes at 0.8g (7.85 m/s²). What load transfers to the front?",
            "options": [
              {
                "id": "a",
                "label": "A) ΔW = 2,113 Newtons",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 500 Newtons",
                "correct": false
              }
            ],
            "solution": [
              "ΔW = (1400 · 0.8 · 9.81 · 0.5) / 2.6 = 2,112.9 N."
            ]
          }
        ]
      },
      {
        "id": "vehicle-03",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "3. Centripetal Acceleration & Lateral Grip",
        "topic": "Cornering Physics",
        "summary": "a_lat = v² / R: why doubling cornering speed quadruples required tire grip.",
        "scenario": "Highway exit ramps banked at steep angles to prevent high-center-of-gravity trucks from toppling over.",
        "intuition": "Cornering requires centripetal acceleration a_lat = v² / R directed toward the turn center. Because velocity is squared, rounding a curve at 100 km/h requires 4× more lateral tire force than at 50 km/h.",
        "notation": [
          {
            "sym": "a_{lat}",
            "name": "Lateral Acceleration",
            "meaning": "a = v² / R in m/s² or g's"
          }
        ],
        "formulas": [
          {
            "label": "Centripetal Acceleration",
            "math": "a_{lat} = \\frac{v^2}{R}",
            "desc": "Inversely proportional to turn radius R"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_steer_ang",
            "label": "Steer Angle (°)",
            "min": 0,
            "max": 20,
            "step": 1,
            "val": 8,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "v3-p1",
            "title": "Problem 1: Calculating Cornering G's",
            "statement": "A car rounds a 50m radius curve at 20 m/s (72 km/h). What lateral acceleration does it pull?",
            "options": [
              {
                "id": "a",
                "label": "A) 8.0 m/s² (0.82 g)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 2.0 m/s²",
                "correct": false
              }
            ],
            "solution": [
              "a = (20)² / 50 = 400 / 50 = 8.0 m/s² = 0.816 g."
            ]
          }
        ]
      },
      {
        "id": "vehicle-04",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "4. Tire Slip Angle (α) & Cornering Stiffness (C_α)",
        "topic": "Tire Deformation",
        "summary": "Tires do not steer like train wheels; rubber must deform to produce lateral force.",
        "scenario": "Racing slicks producing peak grip at 6° slip angle vs passenger tires at 10°.",
        "intuition": "The tire slip angle α is the angular difference between wheel heading and actual tire travel direction. At modest angles, lateral cornering force is linear: F_y = C_α · α.",
        "notation": [
          {
            "sym": "α",
            "name": "Slip Angle",
            "meaning": "Deformation angle in degrees"
          },
          {
            "sym": "C_α",
            "name": "Cornering Stiffness",
            "meaning": "Slope dF_y / dα (N/deg)"
          }
        ],
        "formulas": [
          {
            "label": "Linear Cornering Force",
            "math": "F_y = C_\\alpha · \\alpha",
            "desc": "Valid up to peak tire grip (~6° to 10°)"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_steer_ang",
            "label": "Slip Angle α (°)",
            "min": 0,
            "max": 12,
            "step": 0.5,
            "val": 3,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "v4-p1",
            "title": "Problem 1: Cornering Force at 3° Slip",
            "statement": "A tire has cornering stiffness C_α = 1,200 N/deg. How much lateral force does it produce at 3° slip?",
            "options": [
              {
                "id": "a",
                "label": "A) 3,600 Newtons (F_y = C_α · α)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 400 Newtons",
                "correct": false
              }
            ],
            "solution": [
              "F_y = 1200 · 3 = 3,600 N."
            ]
          }
        ]
      },
      {
        "id": "vehicle-05",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "5. Bicycle Model & The Understeer Gradient (K_us)",
        "topic": "Handling Theory",
        "summary": "Predicting whether front or rear tires run out of grip first in steady-state turns.",
        "scenario": "Passenger car safety standards mandating mild understeer so ordinary drivers don't spin out.",
        "intuition": "The bicycle model collapses 4 wheels into single front and rear tires. Understeer gradient K_us = (W_f / C_αf) - (W_r / C_αr). If K_us > 0, the car understeers (front pushes wide); if K_us < 0, it oversteers.",
        "notation": [
          {
            "sym": "K_{us}",
            "name": "Understeer Gradient",
            "meaning": "Rate of steering increase per g (deg/g)"
          }
        ],
        "formulas": [
          {
            "label": "Steering Angle Equation",
            "math": "\\delta = \\frac{L}{R} + K_{us} · a_y",
            "desc": "Kinematic Ackerman angle plus dynamic understeer correction"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_steer_ang",
            "label": "Steer Angle",
            "min": -15,
            "max": 15,
            "step": 1,
            "val": 6,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "v5-p1",
            "title": "Problem 1: Identifying Understeer Behavior",
            "statement": "If a car requires more steering angle as speed increases in a constant radius turn, it is:",
            "options": [
              {
                "id": "a",
                "label": "A) Understeering (K_us > 0)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Oversteering",
                "correct": false
              }
            ],
            "solution": [
              "Understeer means front tires require higher slip angle to generate needed cornering force."
            ]
          }
        ]
      },
      {
        "id": "vehicle-06",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "6. Oversteer & Lift-Off Spin Recovery",
        "topic": "Vehicle Instability",
        "summary": "Why lifting off throttle mid-corner unloads rear tires and triggers snap oversteer.",
        "scenario": "Electronic Stability Control (ESC) braking individual outer front wheels to arrest spins.",
        "intuition": "Lifting off throttle causes forward weight transfer, unloading rear tires and reducing rear cornering capacity. If rear slip angle exceeds front, yaw rate diverges into a spin. Recovery requires immediate counter-steering.",
        "notation": [
          {
            "sym": "ψ̇",
            "name": "Yaw Rate",
            "meaning": "Rotational rate about vertical Z-axis (deg/s)"
          }
        ],
        "formulas": [
          {
            "label": "Critical Speed (Oversteer)",
            "math": "v_{crit} = \\sqrt{\\frac{L}{-K_{us}}}",
            "desc": "Speed above which oversteering car becomes open-loop unstable"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_steer_ang",
            "label": "Counter-steer Angle",
            "min": -15,
            "max": 15,
            "step": 1,
            "val": -5,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "v6-p1",
            "title": "Problem 1: Counter-Steering Mechanics",
            "statement": "When a car begins to oversteer (rear slides out to the right), what steering input corrects it?",
            "options": [
              {
                "id": "a",
                "label": "A) Counter-steer smoothly into the slide (steer right)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Steer harder left",
                "correct": false
              }
            ],
            "solution": [
              "Counter-steering aligns front tires with vehicle velocity vector, restoring rear traction balance."
            ]
          }
        ]
      },
      {
        "id": "vehicle-07",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "7. Roll Center Height & Anti-Roll Bars",
        "topic": "Roll Stiffness",
        "summary": "Controlling body lean in corners without stiffening primary ride springs.",
        "scenario": "Adding a stiffer rear anti-roll bar to reduce front understeer in front-wheel-drive cars.",
        "intuition": "The kinematic roll center is the point about which the body rotates in roll. Anti-roll bars (sway bars) connect left and right suspension arms with a torsion spring, transferring roll resistance across the axle.",
        "notation": [
          {
            "sym": "k_\\phi",
            "name": "Roll Stiffness",
            "meaning": "Roll resistance torque per degree (N·m/deg)"
          }
        ],
        "formulas": [
          {
            "label": "Lateral Load Transfer in Roll",
            "math": "\\Delta F_{z,lat} = \\frac{k_\\phi · \\phi + m a_y h_{rc}}{t}",
            "desc": "Total roll load transfer across track width t"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_cg_h",
            "label": "CG Height (m)",
            "min": 0.3,
            "max": 0.8,
            "step": 0.05,
            "val": 0.48,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "v7-p1",
            "title": "Problem 1: Tuning Sway Bars",
            "statement": "Stiffening the front anti-roll bar causes the car to handle with:",
            "options": [
              {
                "id": "a",
                "label": "A) More understeer (shifts dynamic roll load to front axle)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) More oversteer",
                "correct": false
              }
            ],
            "solution": [
              "The axle with higher roll stiffness carries more dynamic load transfer, losing net grip first."
            ]
          }
        ]
      },
      {
        "id": "vehicle-08",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "8. Quarter-Car Suspension: Sprung vs Unsprung Mass",
        "topic": "Ride Dynamics",
        "summary": "Why lightweight forged alloy wheels dramatically improve ride quality and tire road holding.",
        "scenario": "Heavy solid truck axles pogo-sticking and bouncing off road ripples at high speed.",
        "intuition": "Sprung mass is supported above the springs (chassis, engine, passengers). Unsprung mass is below the springs (wheels, tires, brakes). A high sprung-to-unsprung mass ratio allows tires to track road bumps without shaking the car.",
        "notation": [
          {
            "sym": "m_s",
            "name": "Sprung Mass",
            "meaning": "Chassis mass supported on suspension"
          },
          {
            "sym": "m_u",
            "name": "Unsprung Mass",
            "meaning": "Wheel, tire, and brake caliper mass"
          }
        ],
        "formulas": [
          {
            "label": "Sprung-to-Unsprung Ratio",
            "math": "\\text{Ratio} = \\frac{m_s}{m_u}",
            "desc": "Higher ratio gives superior ride comfort"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_wheelbase",
            "label": "Wheelbase L",
            "min": 2.0,
            "max": 3.5,
            "step": 0.1,
            "val": 2.7,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "v8-p1",
            "title": "Problem 1: Unsprung Mass Components",
            "statement": "Which components belong to the 'Unsprung Mass' of a vehicle?",
            "options": [
              {
                "id": "a",
                "label": "A) Wheels, tires, brake calipers, wheel hubs, and suspension uprights",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Engine and passengers",
                "correct": false
              }
            ],
            "solution": [
              "Unsprung mass is everything between the road and the suspension springs."
            ]
          }
        ]
      },
      {
        "id": "vehicle-09",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "9. Suspension Natural Frequency (f_n = 1/2π √(k/m))",
        "topic": "Spring Rates",
        "summary": "Targeting 1.2 Hz for plush luxury sedans vs 3.0 Hz for track race cars.",
        "scenario": "Why excessively stiff springs bounce tires off rough pavement and destroy cornering traction.",
        "intuition": "The natural ride frequency f_n = (1/2π) √(k / m_s) determines ride firmness. Passenger cars use 1.0–1.4 Hz to avoid human motion sickness. Formula cars use 3.0–4.0 Hz to support aerodynamic downforce.",
        "notation": [
          {
            "sym": "f_n",
            "name": "Natural Frequency",
            "meaning": "Ride frequency in Hertz (Hz)"
          },
          {
            "sym": "k",
            "name": "Spring Rate",
            "meaning": "Suspension stiffness (N/m)"
          }
        ],
        "formulas": [
          {
            "label": "Natural Frequency Formula",
            "math": "f_n = \\frac{1}{2\\pi} · \\sqrt{\\frac{k}{m_s}}",
            "desc": "Undamped ride bounce frequency"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_cg_h",
            "label": "CG Height",
            "min": 0.3,
            "max": 0.7,
            "step": 0.05,
            "val": 0.5,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "v9-p1",
            "title": "Problem 1: Calculating Ride Frequency",
            "statement": "A quarter-car mass is 350 kg and spring rate is k = 35,000 N/m. What is natural frequency f_n?",
            "options": [
              {
                "id": "a",
                "label": "A) 1.59 Hz",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 10.0 Hz",
                "correct": false
              }
            ],
            "solution": [
              "ω_n = √(35000 / 350) = √100 = 10 rad/s. f_n = 10 / 2π = 1.59 Hz."
            ]
          }
        ]
      },
      {
        "id": "vehicle-10",
        "trackId": "vehicle",
        "trackTitle": "Vehicle Dynamics & Chassis Engineering",
        "trackIcon": "🏎️",
        "title": "10. Shock Absorber Damping Ratio (ζ) & Resonance",
        "topic": "Damper Tuning",
        "summary": "Controlling spring oscillations with viscous hydraulic valves.",
        "scenario": "Worn shock absorbers causing cars to bounce continuously like a pogo stick after hitting a highway dip.",
        "intuition": "A damper dissipates spring energy into heat. The damping ratio ζ = c / (2 √(k m_s)). Road cars target ζ ≈ 0.25–0.35 (comfortable underdamped, settles in 1.5 cycles). Race cars target ζ ≈ 0.65–0.70 for fast transient control.",
        "notation": [
          {
            "sym": "ζ",
            "name": "Damping Ratio",
            "meaning": "Fraction of critical damping (dimensionless)"
          }
        ],
        "formulas": [
          {
            "label": "Damping Ratio Formula",
            "math": "\\zeta = \\frac{c}{2 · \\sqrt{k · m_s}} = \\frac{c}{c_{crit}}",
            "desc": "Underdamped (<1), critically damped (=1)"
          }
        ],
        "simType": "vehicle_dynamics",
        "controls": [
          {
            "id": "veh_accel",
            "label": "Braking Pitch",
            "min": -1,
            "max": 0,
            "step": 0.1,
            "val": -0.6,
            "unit": "g"
          }
        ],
        "problems": [
          {
            "id": "v10-p1",
            "title": "Problem 1: Optimal Road Car Damping",
            "statement": "What damping ratio ζ provides optimal compromise between bump compliance and body control for road cars?",
            "options": [
              {
                "id": "a",
                "label": "A) ζ ≈ 0.25 to 0.35 (Underdamped, settles within 1–2 cycles)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) ζ = 5.0 (Rigid)",
                "correct": false
              }
            ],
            "solution": [
              "A damping ratio around 0.3 gives excellent comfort while damping out rebound within 1.5 cycles."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "materials",
    "title": "Materials Science & Solid Mechanics",
    "icon": "🧱",
    "badge": "Materials",
    "description": "Stress-strain curves, Young's modulus, yield vs UTS, Poisson's ratio, and cyclic fatigue S-N curves.",
    "capstone": {
      "id": "capstone-materials",
      "trackId": "materials",
      "title": "Capstone Project: Aircraft Main Wing Spar Material Selection & Sizing",
      "scenario": "Evaluate Aerospace Grade 7075-T6 Aluminum vs Ti-6Al-4V Titanium vs Carbon Fiber Composite for a wing spar carrying 45 kN bending load across 100,000 flight pressurization cycles with FoS >= 1.5.",
      "targetMetrics": [
        {
          "label": "Working Stress Margin",
          "req": "<= 280 MPa"
        },
        {
          "label": "Fatigue Cycles",
          "req": ">= 100,000"
        },
        {
          "label": "Weight Sizing Target",
          "req": "<= 18.5 kg"
        }
      ],
      "controls": [
        {
          "id": "cap_mat_alloy",
          "label": "Alloy (1:Al 7075, 2:Ti-6Al-4V, 3:CFRP)",
          "min": 1,
          "max": 3,
          "step": 1,
          "val": 1,
          "unit": ""
        },
        {
          "id": "cap_mat_thick",
          "label": "Flange Thickness (mm)",
          "min": 8,
          "max": 25,
          "step": 1,
          "val": 14,
          "unit": "mm"
        }
      ]
    },
    "lessons": [
      {
        "id": "materials-01",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "1. Engineering Stress (σ = F/A) & Engineering Strain (ε = ΔL/L)",
        "topic": "Stress-Strain Basics",
        "summary": "Normalizing forces and deformations so material properties are independent of part size.",
        "scenario": "Calculating whether a 10mm bolt or a 20mm bolt is required to support a 5-ton passenger elevator safely.",
        "intuition": "Stress σ is force per unit area (Pascals, Pa; 1 MPa = 1 N/mm²). Strain ε is fractional elongation ΔL / L_0 (dimensionless). This allows comparing structural steel against aluminum regardless of bar size.",
        "notation": [
          {
            "sym": "σ",
            "name": "Normal Stress",
            "meaning": "Force per unit area: σ = F / A (MPa)"
          },
          {
            "sym": "ε",
            "name": "Normal Strain",
            "meaning": "Deformation ratio: ε = ΔL / L_0"
          }
        ],
        "formulas": [
          {
            "label": "Engineering Stress",
            "math": "\\sigma = \\frac{F}{A_0}",
            "desc": "Nominal tensile or compressive stress"
          },
          {
            "label": "Engineering Strain",
            "math": "\\varepsilon = \\frac{\\Delta L}{L_0}",
            "desc": "Fractional dimensional change"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Tensile Force (kN)",
            "min": 10,
            "max": 150,
            "step": 5,
            "val": 65,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "mat1-p1",
            "title": "Problem 1: Calculating Tensile Stress",
            "statement": "A 100 kN tensile force pulls a steel bar with cross-section A = 500 mm². What is stress σ?",
            "options": [
              {
                "id": "a",
                "label": "A) 200 MPa (200 N/mm²)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 50 MPa",
                "correct": false
              }
            ],
            "solution": [
              "σ = F / A = 100,000 N / 500 mm² = 200 N/mm² = 200 MPa."
            ]
          }
        ]
      },
      {
        "id": "materials-02",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "2. Hooke's Law & Young's Modulus of Elasticity (E)",
        "topic": "Material Stiffness",
        "summary": "The atomic spring constant: how much a material stretches elastically under load.",
        "scenario": "Why structural steel (E = 200 GPa) deflects 3 times less than aluminum (E = 70 GPa) under identical geometry.",
        "intuition": "In the elastic zone, atoms stretch like tiny interatomic springs. Stress is proportional to strain: σ = E · ε. When load is removed, the material springs back completely with zero permanent deformation.",
        "notation": [
          {
            "sym": "E",
            "name": "Young's Modulus",
            "meaning": "Elastic stiffness in Pascals (GPa)"
          }
        ],
        "formulas": [
          {
            "label": "Hooke's Law (1D)",
            "math": "\\sigma = E · \\varepsilon",
            "desc": "Linear elastic behavior"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Applied Load (kN)",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "mat2-p1",
            "title": "Problem 1: Elastic Strain in Steel",
            "statement": "A steel rod with E = 200 GPa is stressed to σ = 300 MPa. What is its elastic strain ε?",
            "options": [
              {
                "id": "a",
                "label": "A) ε = 0.0015 (0.15% elongation)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) ε = 1.5",
                "correct": false
              }
            ],
            "solution": [
              "ε = σ / E = 300e6 / 200e9 = 0.0015."
            ]
          }
        ]
      },
      {
        "id": "materials-03",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "3. Shear Stress (τ = V/A) & Shear Modulus (G)",
        "topic": "Shearing Forces",
        "summary": "Slicing forces that slide parallel atomic planes past each other.",
        "scenario": "Sizing drive shaft diameter to transmit 400 N·m engine torque without twisting apart.",
        "intuition": "Shear stress τ acts parallel to the cross-sectional surface. Shear strain γ measures angular distortion. The shear modulus G = E / [2(1 + ν)] links shear stress to angular shear strain: τ = G · γ.",
        "notation": [
          {
            "sym": "τ",
            "name": "Shear Stress",
            "meaning": "Parallel slicing force per area (MPa)"
          },
          {
            "sym": "G",
            "name": "Shear Modulus",
            "meaning": "Shear stiffness (GPa)"
          }
        ],
        "formulas": [
          {
            "label": "Shear Modulus Relation",
            "math": "G = \\frac{E}{2 · (1 + \\nu)}",
            "desc": "Isotropic elastic relation with Poisson's ratio"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Shear Force (kN)",
            "min": 10,
            "max": 120,
            "step": 5,
            "val": 40,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "mat3-p1",
            "title": "Problem 1: Calculating Shear Modulus",
            "statement": "For steel with E = 200 GPa and Poisson's ratio ν = 0.30, what is Shear Modulus G?",
            "options": [
              {
                "id": "a",
                "label": "A) G = 76.9 GPa",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) G = 200 GPa",
                "correct": false
              }
            ],
            "solution": [
              "G = E / [2 · (1 + ν)] = 200 / [2 · 1.30] = 76.92 GPa."
            ]
          }
        ]
      },
      {
        "id": "materials-04",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "4. Poisson's Ratio (ν = -ε_lat / ε_axial)",
        "topic": "Lateral Contraction",
        "summary": "Why stretching a rubber band makes it visibly thinner in width.",
        "scenario": "Rubber has ν ≈ 0.50 (incompressible) while cork has ν ≈ 0.0 (does not expand sideways when forced into a bottle).",
        "intuition": "When a solid is stretched axially, Poisson's ratio ν measures how much it contracts laterally: ν = -ε_lateral / ε_axial. For most metals, ν ≈ 0.28 to 0.33.",
        "notation": [
          {
            "sym": "ν",
            "name": "Poisson's Ratio",
            "meaning": "Lateral / axial strain ratio (dimensionless)"
          }
        ],
        "formulas": [
          {
            "label": "Poisson Contraction",
            "math": "\\varepsilon_{lat} = -\\nu · \\varepsilon_{axial}",
            "desc": "Transverse strain under axial load"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_diam",
            "label": "Diameter (mm)",
            "min": 8,
            "max": 25,
            "step": 1,
            "val": 16,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "mat4-p1",
            "title": "Problem 1: Lateral Contraction in Aluminum",
            "statement": "An aluminum bar (ν = 0.33) stretches axially by +0.003. What is its lateral strain?",
            "options": [
              {
                "id": "a",
                "label": "A) -0.00099 (Contracts in thickness by ~0.1%)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) +0.003",
                "correct": false
              }
            ],
            "solution": [
              "ε_lat = -0.33 · 0.003 = -0.00099."
            ]
          }
        ]
      },
      {
        "id": "materials-05",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "5. Tensile Testing: Yield Strength & 0.2% Offset",
        "topic": "Plastic Deformation",
        "summary": "The boundary where metal stops springing back and permanently bends.",
        "scenario": "Automobile crumple zones engineered to yield plastically and absorb crash kinetic energy safely.",
        "intuition": "Dislocations slip through the metal crystal lattice at the Yield Point σ_y. The 0.2% offset rule draws a line parallel to Young's modulus starting at 0.002 strain to define standardized yield strength.",
        "notation": [
          {
            "sym": "σ_y",
            "name": "Yield Strength",
            "meaning": "Onset of permanent plastic deformation (MPa)"
          }
        ],
        "formulas": [
          {
            "label": "0.2% Offset Yield Criterion",
            "math": "\\sigma_y = \\sigma(\\varepsilon = \\varepsilon_{elastic} + 0.002)",
            "desc": "Standard engineering yield definition"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Tensile Force (kN)",
            "min": 20,
            "max": 160,
            "step": 5,
            "val": 75,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "mat5-p1",
            "title": "Problem 1: Why Use 0.2% Offset?",
            "statement": "Why do engineering standards use a '0.2% offset' to define yield strength σ_y?",
            "options": [
              {
                "id": "a",
                "label": "A) Most metals transition smoothly without a sharp kink, requiring a standard reference point",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 0.2% is the fracture point",
                "correct": false
              }
            ],
            "solution": [
              "The 0.2% offset creates an unambiguous standard reference point for onset of permanent plastic deformation."
            ]
          }
        ]
      },
      {
        "id": "materials-06",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "6. Ultimate Tensile Strength (UTS) & Necking",
        "topic": "Failure Limits",
        "summary": "Maximum engineering stress before localized cross-section thinning begins.",
        "scenario": "Deep drawing sheet metal into beverage cans and vehicle fenders without tearing.",
        "intuition": "As strain hardening reaches its limit, deformation concentrates into a localized region called a 'neck'. The cross-sectional area shrinks rapidly, causing engineering stress to drop until brittle or ductile fracture occurs.",
        "notation": [
          {
            "sym": "σ_{uts}",
            "name": "Ultimate Tensile Strength",
            "meaning": "Peak engineering stress on curve (MPa)"
          }
        ],
        "formulas": [
          {
            "label": "True Stress vs Engineering Stress",
            "math": "\\sigma_{true} = \\sigma_{eng} · (1 + \\varepsilon_{eng})",
            "desc": "Accounts for cross-sectional area reduction"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Load (kN)",
            "min": 30,
            "max": 180,
            "step": 5,
            "val": 90,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "mat6-p1",
            "title": "Problem 1: Behavior Past UTS",
            "statement": "What happens to a tensile specimen once it passes its Ultimate Tensile Strength (UTS)?",
            "options": [
              {
                "id": "a",
                "label": "A) Localized necking begins and engineering stress drops until fracture",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) The material becomes 10× stronger",
                "correct": false
              }
            ],
            "solution": [
              "At UTS, deformation concentrates into a localized neck where true cross-sectional area shrinks rapidly."
            ]
          }
        ]
      },
      {
        "id": "materials-07",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "7. Factor of Safety (FoS) & Allowable Stress",
        "topic": "Safety Margins",
        "summary": "The ratio of material structural capability to maximum expected working stress.",
        "scenario": "Civil highway bridges designed with FoS = 2.0; passenger elevators with FoS = 4.0; orbital rockets with FoS = 1.25.",
        "intuition": "To account for material imperfections, manufacturing tolerances, and unexpected overload spikes, engineers derate working stresses: σ_allowable = σ_yield / FoS.",
        "notation": [
          {
            "sym": "FoS",
            "name": "Factor of Safety",
            "meaning": "FoS = σ_yield / σ_allowable"
          }
        ],
        "formulas": [
          {
            "label": "Allowable Stress Formula",
            "math": "\\sigma_{allow} = \\frac{\\sigma_{yield}}{\\text{FoS}}",
            "desc": "Safe working stress limit"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_diam",
            "label": "Rod Diam (mm)",
            "min": 10,
            "max": 25,
            "step": 1,
            "val": 16,
            "unit": "mm"
          }
        ],
        "problems": [
          {
            "id": "mat7-p1",
            "title": "Problem 1: Sizing Safe Allowable Stress",
            "statement": "A steel has yield strength σ_y = 360 MPa. If design FoS = 1.8, what is maximum allowable stress?",
            "options": [
              {
                "id": "a",
                "label": "A) 200 MPa (σ_y / FoS)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 648 MPa",
                "correct": false
              }
            ],
            "solution": [
              "σ_allow = 360 / 1.8 = 200 MPa."
            ]
          }
        ]
      },
      {
        "id": "materials-08",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "8. Cyclic Fatigue: The S-N Curve (Wöhler) & Endurance Limit",
        "topic": "Metal Fatigue",
        "summary": "Why parts fail at low stress after millions of microscopic vibration cycles.",
        "scenario": "Aloha Airlines Flight 243 cabin roof tearing off in mid-air from cyclic cabin pressurization micro-cracks.",
        "intuition": "Cyclic stress causes micro-cracks at rivet holes and grain boundaries to coalesce over time. Ferrous steels exhibit an Endurance Limit S_e: below this threshold, the part will theoretically survive infinite cycles!",
        "notation": [
          {
            "sym": "S_e",
            "name": "Endurance Limit",
            "meaning": "Cyclic stress for infinite fatigue life (~0.5 UTS)"
          },
          {
            "sym": "N_f",
            "name": "Cycles to Failure",
            "meaning": "Fatigue cycle life"
          }
        ],
        "formulas": [
          {
            "label": "Basquin's Fatigue Law",
            "math": "\\sigma_a = \\sigma_f' · (2N_f)^b",
            "desc": "High-cycle fatigue power law"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Cyclic Stress Amp",
            "min": 20,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "mat8-p1",
            "title": "Problem 1: Steel vs Aluminum Fatigue",
            "statement": "What is unique about ferrous steels compared to aluminum under cyclic fatigue?",
            "options": [
              {
                "id": "a",
                "label": "A) Steel has a true Endurance Limit S_e: below this stress it has theoretical infinite life!",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Aluminum never fatigues",
                "correct": false
              }
            ],
            "solution": [
              "Ferrous metals have an endurance limit (~50% of UTS). Aluminum has no endurance limit and will eventually fail if cycled long enough."
            ]
          }
        ]
      },
      {
        "id": "materials-09",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "9. Stress Concentration Factors (K_t) at Holes & Fillets",
        "topic": "Geometric Stress Raisers",
        "summary": "Why sharp interior corners multiply local stress by 300% and initiate cracks.",
        "scenario": "De Havilland Comet jetliner crashes caused by square window corners concentrating cabin pressurization stress.",
        "intuition": "Force lines bunch up around geometric discontinuities (holes, keyways, sharp inside corners). Local peak stress is σ_peak = K_t · σ_nominal, where K_t is the Stress Concentration Factor.",
        "notation": [
          {
            "sym": "K_t",
            "name": "Stress Concentration Factor",
            "meaning": "Peak stress / nominal stress (typically 2.0 to 3.5)"
          }
        ],
        "formulas": [
          {
            "label": "Stress Concentration Relation",
            "math": "\\sigma_{max} = K_t · \\sigma_{nom}",
            "desc": "Amplification of stress at geometric notches"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Nominal Load",
            "min": 20,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "mat9-p1",
            "title": "Problem 1: Peak Stress at a Hole",
            "statement": "A plate with a center hole carries nominal stress σ_nom = 80 MPa. If K_t = 3.0, what is peak stress at the hole edge?",
            "options": [
              {
                "id": "a",
                "label": "A) 240 MPa (easily causes localized yielding or fatigue cracks!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 80 MPa",
                "correct": false
              }
            ],
            "solution": [
              "σ_peak = 3.0 · 80 = 240 MPa."
            ]
          }
        ]
      },
      {
        "id": "materials-10",
        "trackId": "materials",
        "trackTitle": "Materials Science & Solid Mechanics",
        "trackIcon": "🧱",
        "title": "10. Creep, Hardness & Charpy Impact Toughness",
        "topic": "Extreme Environments",
        "summary": "High-temperature elongation over time and cold-temperature brittle fracture.",
        "scenario": "Why the Titanic's hull steel shattered brittlely upon hitting an iceberg in freezing ocean water.",
        "intuition": "Creep is time-dependent plastic flow at elevated temperatures (T > 0.4 T_melt). Impact toughness measures energy absorbed during high-speed fracture (Charpy test). Cold drops metals below their Ductile-to-Brittle Transition Temperature.",
        "notation": [
          {
            "sym": "DBTT",
            "name": "Transition Temp",
            "meaning": "Ductile-to-brittle transition temperature"
          }
        ],
        "formulas": [
          {
            "label": "Steady-State Creep Rate",
            "math": "\\dot{\\varepsilon}_{creep} = A · \\sigma^n · e^{-\\frac{Q}{RT}}",
            "desc": "Exponential thermally activated creep"
          }
        ],
        "simType": "materials_tensile",
        "controls": [
          {
            "id": "mat_force",
            "label": "Impact Energy",
            "min": 10,
            "max": 120,
            "step": 10,
            "val": 50,
            "unit": "J"
          }
        ],
        "problems": [
          {
            "id": "mat10-p1",
            "title": "Problem 1: Titanic Hull Failure",
            "statement": "Why did the Titanic's hull steel shatter brittlely upon hitting the iceberg in 1912?",
            "options": [
              {
                "id": "a",
                "label": "A) Freezing ocean water dropped the steel below its Ductile-to-Brittle Transition Temperature",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Ice was harder than steel",
                "correct": false
              }
            ],
            "solution": [
              "Early 20th century steels with high sulfur/phosphorus content underwent severe embrittlement below freezing."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "statics",
    "title": "Statics & Structural Analysis",
    "icon": "🏛️",
    "badge": "Structures",
    "description": "Free body diagrams, 2D equilibrium, truss analysis, shear force diagrams, and beam bending moments.",
    "capstone": {
      "id": "capstone-statics",
      "trackId": "statics",
      "title": "Capstone Project: 30-Meter Highway Warren Truss Bridge Sizer",
      "scenario": "Analyze a 30m span highway bridge truss carrying two 40-ton moving truck loads. Determine the maximum tension and compression in all members and size steel hollow structural sections with FoS >= 2.0.",
      "targetMetrics": [
        {
          "label": "Max Member Tension",
          "req": "<= 320 kN"
        },
        {
          "label": "Max Member Compression",
          "req": "<= 280 kN"
        },
        {
          "label": "Safety Factor FoS",
          "req": ">= 2.0"
        }
      ],
      "controls": [
        {
          "id": "cap_stat_span",
          "label": "Bay Width (m)",
          "min": 2.5,
          "max": 5.0,
          "step": 0.5,
          "val": 3.75,
          "unit": "m"
        },
        {
          "id": "cap_stat_height",
          "label": "Truss Height (m)",
          "min": 3.0,
          "max": 6.0,
          "step": 0.5,
          "val": 4.5,
          "unit": "m"
        }
      ]
    },
    "lessons": [
      {
        "id": "statics-01",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "1. Free Body Diagrams (FBD): Isolating Supports & Forces",
        "topic": "Statics Foundation",
        "summary": "Drawing the isolated boundary of a body to reveal every applied force and reaction.",
        "scenario": "The #1 skill that separates successful civil/mechanical engineers from catastrophic structural collapses.",
        "intuition": "An FBD cuts a component free from its surroundings. Every physical contact (pins, rollers, cables, gravity) is replaced by an explicit vector arrow representing contact forces.",
        "notation": [
          {
            "sym": "FBD",
            "name": "Free Body Diagram",
            "meaning": "Isolated system force diagram"
          }
        ],
        "formulas": [
          {
            "label": "Equilibrium Condition",
            "math": "\\sum \\mathbf{F} = 0, \\quad \\sum \\mathbf{M} = 0",
            "desc": "No acceleration"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_length",
            "label": "Span L (m)",
            "min": 2,
            "max": 12,
            "step": 0.5,
            "val": 6,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "st1-p1",
            "title": "Problem 1: Replacing Pin Supports",
            "statement": "What must you include when replacing a pinned hinge support on a Free Body Diagram in 2D?",
            "options": [
              {
                "id": "a",
                "label": "A) Two reaction forces: one vertical (R_y) and one horizontal (R_x)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Only a moment",
                "correct": false
              }
            ],
            "solution": [
              "A pin hinge prevents translation in X and Y, producing two perpendicular reaction forces."
            ]
          }
        ]
      },
      {
        "id": "statics-02",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "2. Static Equilibrium in 2D: ΣFx = 0, ΣFy = 0, ΣM = 0",
        "topic": "Equations of Equilibrium",
        "summary": "Three unbreakable conservation equations ensuring an object neither slides nor tips over.",
        "scenario": "Calculating crane outrigger counterweights so a 50-ton mobile crane does not flip forward when lifting.",
        "intuition": "Newton's laws for stationary objects require zero acceleration. In 2D: (1) Sum of horizontal forces = 0, (2) Sum of vertical forces = 0, (3) Sum of rotational moments about any point = 0.",
        "notation": [
          {
            "sym": "Σ M = 0",
            "name": "Moment Equilibrium",
            "meaning": "Clockwise moments balance counter-clockwise"
          }
        ],
        "formulas": [
          {
            "label": "Moment of Force",
            "math": "M = F · d_\\perp",
            "desc": "Force times perpendicular lever arm distance"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_p",
            "label": "Load P (kN)",
            "min": 5,
            "max": 80,
            "step": 5,
            "val": 30,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st2-p1",
            "title": "Problem 1: Seesaw Balance",
            "statement": "A 400 N child sits 2.0 m from fulcrum. Where must an 800 N adult sit to balance the seesaw?",
            "options": [
              {
                "id": "a",
                "label": "A) 1.0 meter from the fulcrum (400 · 2 = 800 · 1)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 2.0 meters",
                "correct": false
              }
            ],
            "solution": [
              "Σ M = 0 => (400 N · 2.0 m) - (800 N · x) = 0 => 800 = 800 x => x = 1.0 m."
            ]
          }
        ]
      },
      {
        "id": "statics-03",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "3. Support Types: Pins, Rollers & Cantilever Clamps",
        "topic": "Boundary Restraints",
        "summary": "Why bridges are built with roller expansion bearings at one end to permit thermal expansion.",
        "scenario": "A bridge expanding 50mm in summer sun would buckle and destroy its concrete abutments without roller expansion joints.",
        "intuition": "Pin supports provide 2 reactions (R_x, R_y). Roller supports provide 1 reaction perpendicular to track (R_y), permitting free expansion. Fixed cantilever clamps provide 3 reactions (R_x, R_y, M).",
        "notation": [
          {
            "sym": "R_A, R_B",
            "name": "Support Reactions",
            "meaning": "Reactive ground forces holding beam in place"
          }
        ],
        "formulas": [
          {
            "label": "Support Degrees of Restraint",
            "math": "r_{pin} = 2, \\quad r_{roller} = 1, \\quad r_{fixed} = 3",
            "desc": "Number of restrained degrees of freedom"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_pos",
            "label": "Load Pos a (m)",
            "min": 1,
            "max": 5,
            "step": 0.5,
            "val": 3,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "st3-p1",
            "title": "Problem 1: Fixed Cantilever Reactions",
            "statement": "How many reaction components does a rigid, fixed cantilever wall support provide in 2D?",
            "options": [
              {
                "id": "a",
                "label": "A) Three: R_x, R_y, and a bending moment M",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) One: R_y only",
                "correct": false
              }
            ],
            "solution": [
              "A rigidly clamped fixed support prevents vertical movement, horizontal movement, and rotation."
            ]
          }
        ]
      },
      {
        "id": "statics-04",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "4. Truss Analysis: The Method of Joints",
        "topic": "Truss Mechanics",
        "summary": "Isolating each pin joint to calculate internal member tension and compression forces.",
        "scenario": "Bicycle frames, roof trusses, and railway bridge frameworks supporting heavy freight trains.",
        "intuition": "A truss consists of straight members joined at frictionless pins. Because forces are axial (tension or compression), isolating each joint provides two concurrent force equations: Σ F_x = 0, Σ F_y = 0.",
        "notation": [
          {
            "sym": "T / C",
            "name": "Tension / Compression",
            "meaning": "Tension pulls away from joint (+); Compression pushes into joint (-)"
          }
        ],
        "formulas": [
          {
            "label": "Joint Equilibrium",
            "math": "\\sum F_x = 0, \\quad \\sum F_y = 0",
            "desc": "Applied at each concurrent truss joint"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_p",
            "label": "Truss Apex Load",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 40,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st4-p1",
            "title": "Problem 1: Moment Equations at Truss Joints",
            "statement": "At a single pin joint in a truss, what equation can you NOT use to solve member forces?",
            "options": [
              {
                "id": "a",
                "label": "A) Σ M = 0 (All forces meet at a concurrent point, so moments are automatically zero)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Σ F_y = 0",
                "correct": false
              }
            ],
            "solution": [
              "Because all truss forces are concurrent at the pin center, only Σ F_x = 0 and Σ F_y = 0 apply at a joint."
            ]
          }
        ]
      },
      {
        "id": "statics-05",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "5. Truss Analysis: The Method of Sections",
        "topic": "Fast Truss Sizing",
        "summary": "Slicing through three truss members to directly solve internal forces in bridge centers.",
        "scenario": "Sizing the critical center chord steel members of a 100-meter railway span without solving 50 individual joints.",
        "intuition": "Cutting an imaginary section through an entire truss exposes internal member forces. Taking moments about convenient joint intersections solves critical chord loads directly in one step.",
        "notation": [
          {
            "sym": "F_{member}",
            "name": "Internal Axial Force",
            "meaning": "Direct tension or compression in truss bar (kN)"
          }
        ],
        "formulas": [
          {
            "label": "Section Equilibrium",
            "math": "\\sum M_{joint} = 0",
            "desc": "Solves one unknown member force directly"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_p",
            "label": "Load P (kN)",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st5-p1",
            "title": "Problem 1: Cutting Member Limits",
            "statement": "Why can you generally cut through a maximum of three unknown members in the Method of Sections?",
            "options": [
              {
                "id": "a",
                "label": "A) Because there are only three independent 2D equilibrium equations (ΣFx, ΣFy, ΣM)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Because trusses only have three sides",
                "correct": false
              }
            ],
            "solution": [
              "Three independent equilibrium equations can solve at most three algebraic unknowns."
            ]
          }
        ]
      },
      {
        "id": "statics-06",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "6. Zero-Force Members in Bridge & Roof Trusses",
        "topic": "Truss Inspection",
        "summary": "Spotting members that carry zero load under primary static conditions by inspection.",
        "scenario": "Zero-force members provide essential lateral buckling stability when unexpected crosswinds blow.",
        "intuition": "Rules: (1) If two non-collinear members meet at an unloaded joint, both carry zero force. (2) If three members meet at an unloaded joint where two are collinear, the third is a zero-force member.",
        "notation": [
          {
            "sym": "F = 0",
            "name": "Zero-Force Member",
            "meaning": "Carries zero axial force under current load case"
          }
        ],
        "formulas": [
          {
            "label": "Zero-Force Inspection Rule",
            "math": "F_3 = 0 \\quad \\text{if } F_1, F_2 \\text{ are collinear & joint unloaded}",
            "desc": "Rapid structural inspection"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_p",
            "label": "Load P",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 30,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st6-p1",
            "title": "Problem 1: Inspecting Unloaded Joints",
            "statement": "Two non-collinear truss members meet at an unloaded joint. What are their internal forces?",
            "options": [
              {
                "id": "a",
                "label": "A) Both are zero-force members!",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Both carry 100 kN",
                "correct": false
              }
            ],
            "solution": [
              "If only two non-collinear members meet at a joint with no external load, both must carry zero force."
            ]
          }
        ]
      },
      {
        "id": "statics-07",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "7. Internal Beam Slices: Normal, Shear & Bending Moment",
        "topic": "Internal Beam Forces",
        "summary": "Cutting an imaginary cross-section through a loaded beam to reveal internal stress.",
        "scenario": "Knowing why floor joists crack on their bottom surface under heavy weight instead of their top.",
        "intuition": "Slicing an internal cross-section exposes three internal equilibrium resultants: Normal force N(x), Shear force V(x), and Bending moment M(x). Downward bending puts top fibers in compression and bottom in tension.",
        "notation": [
          {
            "sym": "V(x)",
            "name": "Shear Force",
            "meaning": "Vertical slicing force across section (kN)"
          },
          {
            "sym": "M(x)",
            "name": "Bending Moment",
            "meaning": "Rotational bending torque curling section (kN·m)"
          }
        ],
        "formulas": [
          {
            "label": "Internal Resultant Equations",
            "math": "\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M_{cut} = 0",
            "desc": "Solves internal V(x) and M(x)"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_p",
            "label": "Point Load P",
            "min": 10,
            "max": 80,
            "step": 5,
            "val": 30,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st7-p1",
            "title": "Problem 1: Tension vs Compression in Beams",
            "statement": "When a simply supported beam bends downward under gravity load, the top fibers are in:",
            "options": [
              {
                "id": "a",
                "label": "A) Compression (shortening), while bottom fibers are in Tension (stretching)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Pure tension throughout",
                "correct": false
              }
            ],
            "solution": [
              "Curling downward compresses the top face and stretches the bottom face."
            ]
          }
        ]
      },
      {
        "id": "statics-08",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "8. Shear Force Diagrams (SFD): dV/dx = -w(x)",
        "topic": "Shear Distribution",
        "summary": "Graphing the vertical slicing load along every millimeter of a beam.",
        "scenario": "Locating where to add vertical steel stirrups in concrete beams to prevent 45° diagonal shear cracks.",
        "intuition": "The differential relationship dV/dx = -w(x) proves that the slope of the Shear Force Diagram equals the negative of the distributed load. Concentrated point loads create instantaneous vertical step jumps.",
        "notation": [
          {
            "sym": "w(x)",
            "name": "Distributed Load",
            "meaning": "Load per unit length: kN/m"
          }
        ],
        "formulas": [
          {
            "label": "Differential Shear Relation",
            "math": "\\frac{dV}{dx} = -w(x)",
            "desc": "Shear is the integral of distributed load"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_p",
            "label": "Load P (kN)",
            "min": 10,
            "max": 60,
            "step": 5,
            "val": 30,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st8-p1",
            "title": "Problem 1: Shape of SFD Under Point Load",
            "statement": "A simply supported beam carries a point load P at midpoint. What shape is the Shear Force Diagram?",
            "options": [
              {
                "id": "a",
                "label": "A) Constant positive step, dropping abruptly by P at load point, then constant negative step",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Parabolic curve",
                "correct": false
              }
            ],
            "solution": [
              "Point loads create instant vertical step discontinuities in shear force."
            ]
          }
        ]
      },
      {
        "id": "statics-09",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "9. Bending Moment Diagrams (BMD): dM/dx = V(x)",
        "topic": "Moment Distribution",
        "summary": "The bending moment is the mathematical integral of the shear force.",
        "scenario": "The peak bending moment occurs at the exact cross-section where shear force passes through zero.",
        "intuition": "Because dM/dx = V(x), change in bending moment between two points equals the area under the Shear Force Diagram. Where shear crosses zero (V = 0), bending moment reaches its absolute peak maximum.",
        "notation": [
          {
            "sym": "M_{max}",
            "name": "Maximum Bending Moment",
            "meaning": "Critical structural design moment (kN·m)"
          }
        ],
        "formulas": [
          {
            "label": "Max Moment: Simply Supported (Center Point Load)",
            "math": "M_{max} = \\frac{P · L}{4}",
            "desc": "Standard textbook benchmark"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_length",
            "label": "Span L (m)",
            "min": 4,
            "max": 12,
            "step": 0.5,
            "val": 8,
            "unit": "m"
          },
          {
            "id": "bm_load_p",
            "label": "Load P (kN)",
            "min": 10,
            "max": 60,
            "step": 5,
            "val": 40,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st9-p1",
            "title": "Problem 1: Max Moment Under Point Load",
            "statement": "A simply supported 8.0m girder carries P = 40 kN at its center. What is maximum moment M_max?",
            "options": [
              {
                "id": "a",
                "label": "A) 80 kN·m ((P · L) / 4 = (40 · 8) / 4)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 160 kN·m",
                "correct": false
              }
            ],
            "solution": [
              "M_max = (P · L) / 4 = (40 · 8.0) / 4 = 80 kN·m at the exact center."
            ]
          }
        ]
      },
      {
        "id": "statics-10",
        "trackId": "statics",
        "trackTitle": "Statics & Structural Analysis",
        "trackIcon": "🏛️",
        "title": "10. Euler-Bernoulli Bending Stress (σ = M·y / I)",
        "topic": "Section Sizing",
        "summary": "Why I-beams concentrate steel in outer flanges where distance 'y' is greatest.",
        "scenario": "Sizing floor joists: why a 2×8 beam is 4× stiffer than a 2×4 beam with only 2× the wood mass.",
        "intuition": "Bending stress σ = (M · y) / I is zero at the neutral axis (y = 0) and maximum at outer fibers. Moment of inertia for a rectangle is I = b h³ / 12: doubling beam height increases bending resistance by 8×!",
        "notation": [
          {
            "sym": "I",
            "name": "Second Moment of Area",
            "meaning": "Geometric bending resistance (m⁴ or mm⁴)"
          },
          {
            "sym": "y",
            "name": "Distance from Neutral Axis",
            "meaning": "Fiber distance from center (m)"
          }
        ],
        "formulas": [
          {
            "label": "Euler-Bernoulli Flexure Formula",
            "math": "\\sigma = \\frac{M · y}{I}",
            "desc": "Linear stress distribution across beam depth"
          }
        ],
        "simType": "statics_beam",
        "controls": [
          {
            "id": "bm_load_p",
            "label": "Load P",
            "min": 10,
            "max": 60,
            "step": 5,
            "val": 30,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "st10-p1",
            "title": "Problem 1: Calculating Bending Stress",
            "statement": "A beam has I = 2.0 × 10⁻⁵ m⁴ and experiences M = 40 kN·m. What is stress at y = 0.10 m?",
            "options": [
              {
                "id": "a",
                "label": "A) 200 MPa ((40,000 · 0.10) / 2.0e-5)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 20 MPa",
                "correct": false
              }
            ],
            "solution": [
              "σ = (M · y) / I = (40,000 · 0.10) / 2.0e-5 = 4,000 / 2.0e-5 = 200 MPa."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "civil",
    "title": "Civil Engineering: Concrete, Steel & Soils",
    "icon": "🏗️",
    "badge": "Civil & Geotech",
    "description": "Reinforced concrete beam mechanics, Euler column buckling, Terzaghi effective stress, and retaining walls.",
    "capstone": {
      "id": "capstone-civil",
      "trackId": "civil",
      "title": "Capstone Project: Skyscraper Foundation & Retaining Wall Sizer",
      "scenario": "Design a combined reinforced concrete footing and 6m basement retaining wall in saturated sandy soil (φ' = 32°, γ = 19 kN/m³) to safely carry 8,000 kN column vertical load without soil bearing failure.",
      "targetMetrics": [
        {
          "label": "Foundation Bearing Pressure",
          "req": "<= 350 kPa"
        },
        {
          "label": "Overturning Safety Factor",
          "req": ">= 2.0"
        },
        {
          "label": "Column Buckling Margin",
          "req": ">= 2.5"
        }
      ],
      "controls": [
        {
          "id": "cap_civ_footing",
          "label": "Footing Width (m)",
          "min": 3.0,
          "max": 7.0,
          "step": 0.5,
          "val": 5.0,
          "unit": "m"
        },
        {
          "id": "cap_civ_wall_thk",
          "label": "Wall Thickness (mm)",
          "min": 300,
          "max": 800,
          "step": 50,
          "val": 500,
          "unit": "mm"
        }
      ]
    },
    "lessons": [
      {
        "id": "civil-01",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "1. Plain Concrete Mechanics: Compressive vs Tensile Strength",
        "topic": "Concrete Fundamentals",
        "summary": "Why unreinforced concrete collapses in brittle tension at barely 10% of compressive strength.",
        "scenario": "Pouring highway pavement slabs and building foundation footings.",
        "intuition": "Concrete is artificial stone. Micro-cracks naturally exist in the cement paste matrix. Under compression, micro-cracks close; under tension, micro-cracks rapidly propagate, causing catastrophic brittle fracture.",
        "notation": [
          {
            "sym": "f'_c",
            "name": "Compressive Strength",
            "meaning": "28-day cylinder strength (typically 25–40 MPa)"
          }
        ],
        "formulas": [
          {
            "label": "Concrete Tensile Split Strength",
            "math": "f_t \\approx 0.56 · \\sqrt{f'_c} \\approx 0.10 · f'_c",
            "desc": "Barely 10% of compressive capacity"
          }
        ],
        "simType": "civil_concrete_buckling",
        "controls": [
          {
            "id": "civ_rebar_as",
            "label": "Rebar As (mm²)",
            "min": 400,
            "max": 2500,
            "step": 100,
            "val": 1200,
            "unit": "mm²"
          }
        ],
        "problems": [
          {
            "id": "civ1-p1",
            "title": "Problem 1: Estimating Concrete Tensile Strength",
            "statement": "A concrete mix has compressive strength f'_c = 30 MPa. What is its estimated tensile split strength?",
            "options": [
              {
                "id": "a",
                "label": "A) ~3.0 MPa (barely 10% of compressive strength)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 30 MPa",
                "correct": false
              }
            ],
            "solution": [
              "Concrete is strong under compression, but weak and micro-cracked in tension (~10%)."
            ]
          }
        ]
      },
      {
        "id": "civil-02",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "2. Reinforced Concrete (RC) Mechanics & Tension Rebar",
        "topic": "Composite Mechanics",
        "summary": "Placing ductile high-strength steel rebar where tensile stresses develop.",
        "scenario": "Why rebar is cast at the bottom of simply supported beams and top of cantilever balconies.",
        "intuition": "Steel rebar carries the tensile loads that would shatter plain concrete. Steel and concrete have almost identical coefficients of thermal expansion (α ≈ 12 × 10⁻⁶ /°C), ensuring temperature swings don't crack the bond.",
        "notation": [
          {
            "sym": "f_y",
            "name": "Rebar Yield Strength",
            "meaning": "Grade 60 = 420 MPa; Grade 40 = 280 MPa"
          }
        ],
        "formulas": [
          {
            "label": "Internal Couple Balance",
            "math": "C = T \\implies 0.85 · f'_c · a · b = A_s · f_y",
            "desc": "Concrete compression equals steel tension"
          }
        ],
        "simType": "civil_concrete_buckling",
        "controls": [
          {
            "id": "civ_rebar_as",
            "label": "Rebar Area A_s",
            "min": 400,
            "max": 2000,
            "step": 100,
            "val": 1000,
            "unit": "mm²"
          }
        ],
        "problems": [
          {
            "id": "civ2-p1",
            "title": "Problem 1: Thermal Compatibility",
            "statement": "Why can steel and concrete be cast together into composite structures without separating in summer heat?",
            "options": [
              {
                "id": "a",
                "label": "A) They share almost identical coefficients of thermal expansion (α ≈ 12 × 10⁻⁶ /°C)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Concrete acts as a glue",
                "correct": false
              }
            ],
            "solution": [
              "Identical thermal expansion ensures seasonal temperature swings do not tear the internal bond apart."
            ]
          }
        ]
      },
      {
        "id": "civil-03",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "3. Neutral Axis Location & Whitney Stress Block",
        "topic": "RC Analysis",
        "summary": "Treating concrete compression as an equivalent rectangular stress block of depth 'a'.",
        "scenario": "Calculating building slab moment capacities under building code standards (ACI 318 / Eurocode 2).",
        "intuition": "Concrete in tension cracks completely and carries zero load. The top compression zone is modeled as an equivalent Whitney stress block of intensity 0.85 f'_c and depth a = (A_s f_y) / (0.85 f'_c b).",
        "notation": [
          {
            "sym": "a",
            "name": "Whitney Block Depth",
            "meaning": "Depth of compressive concrete block (mm)"
          }
        ],
        "formulas": [
          {
            "label": "Whitney Block Depth Formula",
            "math": "a = \\frac{A_s · f_y}{0.85 · f'_c · b}",
            "desc": "Derived by setting compression C = tension T"
          }
        ],
        "simType": "civil_concrete_buckling",
        "controls": [
          {
            "id": "civ_rebar_as",
            "label": "Rebar As (mm²)",
            "min": 500,
            "max": 2000,
            "step": 100,
            "val": 1200,
            "unit": "mm²"
          }
        ],
        "problems": [
          {
            "id": "civ3-p1",
            "title": "Problem 1: Tensile Concrete Assumption",
            "statement": "In an RC beam, what assumption is made about the cracked concrete in the tension zone?",
            "options": [
              {
                "id": "a",
                "label": "A) It carries ZERO tensile force (steel rebar carries 100% of tension)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) It carries 50%",
                "correct": false
              }
            ],
            "solution": [
              "Building codes assume tensile concrete cracks completely, transferring all tension to steel rebar."
            ]
          }
        ]
      },
      {
        "id": "civil-04",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "4. Nominal Bending Capacity of RC Beams (M_n)",
        "topic": "Beam Capacity",
        "summary": "M_n = A_s · f_y · (d - a/2): tension-compression couple moment arm.",
        "scenario": "Designing reinforced concrete warehouse beams supporting heavy manufacturing equipment.",
        "intuition": "The internal resisting moment is tension T multiplied by the internal lever arm (d - a/2), where d is the effective depth to the rebar centerline. M_n = A_s f_y (d - a/2).",
        "notation": [
          {
            "sym": "M_n",
            "name": "Nominal Moment Capacity",
            "meaning": "Theoretical bending strength before safety reduction factor (kN·m)"
          }
        ],
        "formulas": [
          {
            "label": "Nominal Moment Capacity Formula",
            "math": "M_n = A_s · f_y · \\left(d - \\frac{a}{2}\\right)",
            "desc": "Couple force times lever arm"
          }
        ],
        "simType": "civil_concrete_buckling",
        "controls": [
          {
            "id": "civ_rebar_as",
            "label": "Rebar As (mm²)",
            "min": 500,
            "max": 2500,
            "step": 100,
            "val": 1000,
            "unit": "mm²"
          }
        ],
        "problems": [
          {
            "id": "civ4-p1",
            "title": "Problem 1: Calculating Moment Capacity",
            "statement": "A beam has A_s = 1,000 mm² (f_y = 400 MPa) with internal lever arm (d - a/2) = 400 mm. What is M_n?",
            "options": [
              {
                "id": "a",
                "label": "A) 160 kN·m (1,000 · 400 · 0.400)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 40 kN·m",
                "correct": false
              }
            ],
            "solution": [
              "M_n = A_s · f_y · lever_arm = (1,000e-6) · (400e6) · (0.400) = 160,000 N·m = 160 kN·m."
            ]
          }
        ]
      },
      {
        "id": "civil-05",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "5. Steel Columns: Compressive Crushing vs Buckling",
        "topic": "Stability Theory",
        "summary": "Short stubby columns crush; tall slender columns spontaneously buckle sideways.",
        "scenario": "Building crane collapses and scaffolding failures under vertical axial weight.",
        "intuition": "A short column fails when compressive stress exceeds yield strength (P = A · σ_y). A slender column fails by elastic geometric buckling at a load far below yield stress.",
        "notation": [
          {
            "sym": "KL/r",
            "name": "Slenderness Ratio",
            "meaning": "Effective length divided by radius of gyration"
          }
        ],
        "formulas": [
          {
            "label": "Slenderness Ratio Definition",
            "math": "\\lambda = \\frac{K · L}{r} = \\frac{K · L}{\\sqrt{I / A}}",
            "desc": "Higher slenderness = extreme buckling hazard"
          }
        ],
        "simType": "civil_concrete_buckling",
        "controls": [
          {
            "id": "civ_col_len",
            "label": "Column Height L (m)",
            "min": 2,
            "max": 8,
            "step": 0.5,
            "val": 4.5,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "civ5-p1",
            "title": "Problem 1: Why Tall Columns Buckle",
            "statement": "Why do tall building columns fail at loads far below the steel's yield strength σ_y?",
            "options": [
              {
                "id": "a",
                "label": "A) Lateral elastic column buckling occurs before yield stress is reached",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Gravity gets stronger",
                "correct": false
              }
            ],
            "solution": [
              "Geometric instability (buckling) dominates slender compressed members."
            ]
          }
        ]
      },
      {
        "id": "civil-06",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "6. Euler's Critical Column Buckling Load (P_cr)",
        "topic": "Euler Buckling",
        "summary": "P_cr = (π² · E · I) / (K · L)²: notice that doubling column height cuts load by 4×!",
        "scenario": "Designing structural steel building frameworks and hydraulic cylinder ram rods.",
        "intuition": "Euler proved that an axially compressed column becomes unstable at critical load P_cr = π² E I / (KL)². Notice that length L is squared in the denominator!",
        "notation": [
          {
            "sym": "P_{cr}",
            "name": "Critical Buckling Load",
            "meaning": "Axial load causing spontaneous sideways bowing (N)"
          }
        ],
        "formulas": [
          {
            "label": "Euler Buckling Formula",
            "math": "P_{cr} = \\frac{\\pi^2 · E · I}{(K · L)^2}",
            "desc": "Inversely proportional to length squared"
          }
        ],
        "simType": "civil_concrete_buckling",
        "controls": [
          {
            "id": "civ_col_len",
            "label": "Column Height L",
            "min": 2,
            "max": 8,
            "step": 0.5,
            "val": 4.0,
            "unit": "m"
          },
          {
            "id": "civ_col_load",
            "label": "Axial Load P",
            "min": 100,
            "max": 800,
            "step": 50,
            "val": 450,
            "unit": "kN"
          }
        ],
        "problems": [
          {
            "id": "civ6-p1",
            "title": "Problem 1: Calculating Buckling Load",
            "statement": "A pinned steel column has L = 4.0m, E = 200 GPa, and I = 5.0 × 10⁻⁶ m⁴. What is Euler load P_cr?",
            "options": [
              {
                "id": "a",
                "label": "A) 617 kN",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 100 kN",
                "correct": false
              }
            ],
            "solution": [
              "P_cr = (π² · 200e9 · 5.0e-6) / (4.0)² = 9,869,600 / 16 = 616,850 N ≈ 617 kN."
            ]
          }
        ]
      },
      {
        "id": "civil-07",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "7. Effective Length Factors (K): Pin-Pin vs Fixed-Free",
        "topic": "Boundary Restraints",
        "summary": "How clamping column ends quadruples resistance to buckling.",
        "scenario": "Why flagpole cantilevers (K = 2.0) buckle under 1/16th the load of fixed-fixed columns (K = 0.5)!",
        "intuition": "Effective length K·L is the distance between zero-moment inflection points. Pinned-pinned has K = 1.0. Fixed-fixed has K = 0.5 (4× stronger!). Fixed-free flagpole has K = 2.0 (4× weaker!).",
        "notation": [
          {
            "sym": "K",
            "name": "Effective Length Factor",
            "meaning": "0.5 (fixed-fixed), 1.0 (pinned), 2.0 (cantilever)"
          }
        ],
        "formulas": [
          {
            "label": "Effective Length Relation",
            "math": "L_e = K · L",
            "desc": "Virtual pinned buckling length"
          }
        ],
        "simType": "civil_concrete_buckling",
        "controls": [
          {
            "id": "civ_col_end",
            "label": "End Boundary K",
            "min": 0.5,
            "max": 2.0,
            "step": 0.5,
            "val": 1.0,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "civ7-p1",
            "title": "Problem 1: Fixed-Fixed Factor K",
            "statement": "What is the effective length factor K for a column rigidly clamped at both base and top?",
            "options": [
              {
                "id": "a",
                "label": "A) K = 0.50 (Effectively halves flexible length, multiplying buckling load by 4×!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) K = 2.0",
                "correct": false
              }
            ],
            "solution": [
              "Fixed-fixed ends introduce inflection points at 0.25L and 0.75L, yielding K = 0.5."
            ]
          }
        ]
      },
      {
        "id": "civil-08",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "8. Soil as a Three-Phase Medium: Voids & Unit Weight",
        "topic": "Soil Basics",
        "summary": "Soil is composed of solid mineral grains, pore water, and void air spaces.",
        "scenario": "Compacting highway embankments with vibrating rollers to eliminate air voids and prevent future road dips.",
        "intuition": "Soil volume is partitioned into solid mineral volume V_s, water volume V_w, and air volume V_a. Void ratio e = V_v / V_s. Unit weight γ = W_total / V_total.",
        "notation": [
          {
            "sym": "e",
            "name": "Void Ratio",
            "meaning": "Volume of voids / volume of solids"
          },
          {
            "sym": "γ",
            "name": "Soil Unit Weight",
            "meaning": "Total weight density (typically 17–21 kN/m³)"
          }
        ],
        "formulas": [
          {
            "label": "Void Ratio Definition",
            "math": "e = \\frac{V_v}{V_s} = \\frac{V_{air} + V_{water}}{V_{solid}}",
            "desc": "Key geotechnical packing parameter"
          }
        ],
        "simType": "soil_mechanics",
        "controls": [
          {
            "id": "soil_unit_wt",
            "label": "Unit Weight γ",
            "min": 16,
            "max": 22,
            "step": 0.5,
            "val": 19,
            "unit": "kN/m³"
          }
        ],
        "problems": [
          {
            "id": "civ8-p1",
            "title": "Problem 1: Defining Soil Porosity",
            "statement": "What does 'Soil Porosity' n measure?",
            "options": [
              {
                "id": "a",
                "label": "A) Volume of void spaces divided by total soil volume: V_v / V_total",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Total weight",
                "correct": false
              }
            ],
            "solution": [
              "Porosity n is the percentage of total soil volume occupied by voids: n = V_v / V_tot."
            ]
          }
        ]
      },
      {
        "id": "civil-09",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "9. Karl Terzaghi's Principle of Effective Stress (σ' = σ - u)",
        "topic": "Geotechnical Cornerstone",
        "summary": "Water pressure has zero shear strength; inter-granular contact stress controls everything.",
        "scenario": "Why heavy rainstorms cause hillside mudslides and foundation settlement.",
        "intuition": "Terzaghi proved soil shear strength and settlement depend solely on Effective Stress: σ' = σ_total - u, where u is pore water pressure. Rising water pressure pushes grains apart, destroying friction!",
        "notation": [
          {
            "sym": "σ'",
            "name": "Effective Stress",
            "meaning": "Grain-to-grain contact stress (kPa)"
          },
          {
            "sym": "u",
            "name": "Pore Water Pressure",
            "meaning": "Fluid pressure inside soil voids (kPa)"
          }
        ],
        "formulas": [
          {
            "label": "Terzaghi's Effective Stress Principle",
            "math": "\\sigma' = \\sigma_{total} - u",
            "desc": "Foundational law of soil mechanics"
          }
        ],
        "simType": "soil_mechanics",
        "controls": [
          {
            "id": "soil_water_tbl",
            "label": "Water Table Depth (m)",
            "min": 0,
            "max": 6,
            "step": 0.5,
            "val": 3.0,
            "unit": "m"
          }
        ],
        "problems": [
          {
            "id": "civ9-p1",
            "title": "Problem 1: Calculating Effective Stress",
            "statement": "Total overburden is σ = 100 kPa and pore water pressure is u = 40 kPa. What is effective stress σ'?",
            "options": [
              {
                "id": "a",
                "label": "A) 60 kPa (σ' = σ - u)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 140 kPa",
                "correct": false
              }
            ],
            "solution": [
              "Effective stress σ' = 100 - 40 = 60 kPa. Intergranular friction drops when water pressure rises!"
            ]
          }
        ]
      },
      {
        "id": "civil-10",
        "trackId": "civil",
        "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
        "trackIcon": "🏗️",
        "title": "10. Mohr-Coulomb Shear Strength & Retaining Walls",
        "topic": "Earth Pressure",
        "summary": "τ = c' + σ' · tan(φ'): calculating lateral thrust on concrete retaining walls.",
        "scenario": "Designing highway cuts, basement retaining walls, and port sea walls.",
        "intuition": "Soil shear strength is τ_f = c' + σ' tan(φ'). Active earth pressure coefficient K_a = (1 - sin φ') / (1 + sin φ'). Total lateral thrust on a wall of height H is P_a = 0.5 K_a γ H².",
        "notation": [
          {
            "sym": "φ'",
            "name": "Friction Angle",
            "meaning": "Internal soil friction angle (typically 28° to 38°)"
          },
          {
            "sym": "K_a",
            "name": "Rankine Active Earth Coefficient",
            "meaning": "Horizontal-to-vertical earth pressure ratio"
          }
        ],
        "formulas": [
          {
            "label": "Rankine Active Thrust on Wall",
            "math": "P_a = \\frac{1}{2} · K_a · \\gamma · H^2",
            "desc": "Horizontal thrust pushing against wall"
          }
        ],
        "simType": "soil_mechanics",
        "controls": [
          {
            "id": "soil_height",
            "label": "Wall Height H (m)",
            "min": 2,
            "max": 8,
            "step": 0.5,
            "val": 5.0,
            "unit": "m"
          },
          {
            "id": "soil_phi",
            "label": "Friction Angle φ (°)",
            "min": 25,
            "max": 40,
            "step": 1,
            "val": 30,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "civ10-p1",
            "title": "Problem 1: Rankine Active Coefficient",
            "statement": "For a sand with friction angle φ' = 30°, what is Rankine active coefficient K_a?",
            "options": [
              {
                "id": "a",
                "label": "A) K_a = 0.333 (1/3)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 0.500",
                "correct": false
              }
            ],
            "solution": [
              "K_a = (1 - sin 30°) / (1 + sin 30°) = 0.50 / 1.50 = 1/3 ≈ 0.333."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "ballistics",
    "title": "Kinematics, Ballistics & Spaceflight",
    "icon": "🚀",
    "badge": "Orbital & Ballistics",
    "description": "2D projectile motion with quadratic atmospheric air drag, terminal velocity, and Tsiolkovsky's rocket delta-V.",
    "capstone": {
      "id": "capstone-ballistics",
      "trackId": "ballistics",
      "title": "Capstone Project: Two-Stage Suborbital Sounding Rocket Sizer",
      "scenario": "Size the propellant mass, structural dry mass, and engine specific impulse (I_sp) for a 2-stage sounding rocket to deliver a 50 kg scientific payload to 120 km space altitude (Karman line).",
      "targetMetrics": [
        {
          "label": "Total Delta-V (Δv)",
          "req": ">= 2,200 m/s"
        },
        {
          "label": "Peak Apogee Height",
          "req": ">= 120.0 km"
        },
        {
          "label": "Liftoff Thrust-to-Weight",
          "req": ">= 2.0 T/W"
        }
      ],
      "controls": [
        {
          "id": "cap_bal_prop1",
          "label": "Stage 1 Propellant (kg)",
          "min": 200,
          "max": 800,
          "step": 25,
          "val": 450,
          "unit": "kg"
        },
        {
          "id": "cap_bal_prop2",
          "label": "Stage 2 Propellant (kg)",
          "min": 50,
          "max": 300,
          "step": 10,
          "val": 120,
          "unit": "kg"
        }
      ]
    },
    "lessons": [
      {
        "id": "ballistics-01",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "1. 2D Projectile Kinematics in Vacuum",
        "topic": "Ideal Trajectories",
        "summary": "Decomposing motion into constant horizontal velocity and constant vertical gravity.",
        "scenario": "Sports ball trajectory baselines before air drag is added.",
        "intuition": "In vacuum, horizontal velocity is constant: v_x = v_0 cos θ. Vertical motion accelerates downward at g: v_y = v_0 sin θ - gt. Range is R = (v_0² sin 2θ) / g.",
        "notation": [
          {
            "sym": "v_0",
            "name": "Launch Velocity",
            "meaning": "Muzzle speed in m/s"
          },
          {
            "sym": "θ",
            "name": "Launch Angle",
            "meaning": "Angle above horizontal"
          }
        ],
        "formulas": [
          {
            "label": "Vacuum Projectile Range",
            "math": "R = \\frac{v_0^2 · \\sin(2\\theta)}{g}",
            "desc": "Maximum at 45° in vacuum"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_v0",
            "label": "Velocity v0 (m/s)",
            "min": 20,
            "max": 150,
            "step": 5,
            "val": 50,
            "unit": "m/s"
          },
          {
            "id": "proj_angle",
            "label": "Angle θ (°)",
            "min": 15,
            "max": 75,
            "step": 5,
            "val": 45,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "bal1-p1",
            "title": "Problem 1: Vacuum Trajectory Apex",
            "statement": "A projectile launched at 50 m/s at 45° in vacuum reaches what maximum height?",
            "options": [
              {
                "id": "a",
                "label": "A) 63.7 meters ((v0 · sin θ)² / 2g)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 127 meters",
                "correct": false
              }
            ],
            "solution": [
              "v_0y = 50 · sin 45° = 35.35 m/s. H_max = (35.35)² / (2 · 9.81) = 63.71 m."
            ]
          }
        ]
      },
      {
        "id": "ballistics-02",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "2. Quadratic Atmospheric Air Drag (F_d = 1/2 ρ v² C_d A)",
        "topic": "Aerodynamic Retardation",
        "summary": "Why real artillery shells travel 40% shorter than vacuum calculations predict.",
        "scenario": "Designing aerodynamic boat-tail nose cones for long-range ballistic projectiles.",
        "intuition": "Air drag opposes velocity in vector direction -v̂: F_drag = 1/2 ρ v² C_d A. Because drag scales with velocity squared v², fast projectiles decelerate violently in dense low altitude air.",
        "notation": [
          {
            "sym": "C_d",
            "name": "Drag Coefficient",
            "meaning": "Shape factor (0.05 for bullet, 0.47 for sphere)"
          }
        ],
        "formulas": [
          {
            "label": "Quadratic Drag Equation",
            "math": "\\mathbf{F}_d = -\\frac{1}{2} · \\rho · v^2 · C_d · A · \\hat{\\mathbf{v}}",
            "desc": "Opposes instantaneous velocity"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_v0",
            "label": "Launch Speed",
            "min": 30,
            "max": 150,
            "step": 5,
            "val": 80,
            "unit": "m/s"
          },
          {
            "id": "proj_drag_cd",
            "label": "Drag Coeff Cd",
            "min": 0.0,
            "max": 1.0,
            "step": 0.05,
            "val": 0.35,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "bal2-p1",
            "title": "Problem 1: Drag Force Scaling",
            "statement": "How does aerodynamic drag change when a projectile's speed doubles?",
            "options": [
              {
                "id": "a",
                "label": "A) Drag quadruples (4×) because drag is proportional to velocity squared v²",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Doubles",
                "correct": false
              }
            ],
            "solution": [
              "F_d = 0.5 · ρ · v² · C_d · A scales with v²."
            ]
          }
        ]
      },
      {
        "id": "ballistics-03",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "3. Terminal Falling Velocity (v_t)",
        "topic": "Steady-State Falling",
        "summary": "The speed where downward gravitational weight exactly equals upward aerodynamic drag.",
        "scenario": "Skydivers altering body orientation to change terminal velocity from 200 km/h (belly-to-earth) to 320 km/h (head-down dive).",
        "intuition": "At terminal velocity, drag equals weight: 1/2 ρ v_t² C_d A = m · g. Solving for velocity: v_t = √((2 m g) / (ρ C_d A)). Net acceleration drops to zero.",
        "notation": [
          {
            "sym": "v_t",
            "name": "Terminal Velocity",
            "meaning": "Maximum falling speed in fluid (m/s)"
          }
        ],
        "formulas": [
          {
            "label": "Terminal Velocity Formula",
            "math": "v_t = \\sqrt{\\frac{2 · m · g}{\\rho · C_d · A}}",
            "desc": "Forces in dynamic equilibrium"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_v0",
            "label": "Initial Speed",
            "min": 20,
            "max": 120,
            "step": 5,
            "val": 60,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "bal3-p1",
            "title": "Problem 1: Acceleration at Terminal Velocity",
            "statement": "At terminal velocity, what is the net acceleration of a falling object?",
            "options": [
              {
                "id": "a",
                "label": "A) Exactly ZERO (drag balances gravity)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 9.81 m/s²",
                "correct": false
              }
            ],
            "solution": [
              "Net force F_net = mg - F_drag = 0, so acceleration a = 0."
            ]
          }
        ]
      },
      {
        "id": "ballistics-04",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "4. Trajectory Asymmetry & Optimal Launch Angles in Air",
        "topic": "Atmospheric Ballistics",
        "summary": "Why optimal launch angle in air drops from 45° down to ~32°–35°.",
        "scenario": "Snipers and long-range ballistic flight computers calculating firing solutions.",
        "intuition": "Drag continuously strips away forward horizontal momentum throughout flight. The projectile falls steeply at the end, making the trajectory an asymmetric teardrop.",
        "notation": [
          {
            "sym": "θ_{opt}",
            "name": "Optimal Launch Angle",
            "meaning": "~32° to 35° in air with drag"
          }
        ],
        "formulas": [
          {
            "label": "Coupled Drag ODEs",
            "math": "m \\frac{dv_x}{dt} = -F_d \\cos\\theta, \\quad m \\frac{dv_y}{dt} = -mg - F_d \\sin\\theta",
            "desc": "Nonlinear trajectory ODEs"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_angle",
            "label": "Launch Angle θ",
            "min": 20,
            "max": 65,
            "step": 1,
            "val": 35,
            "unit": "°"
          }
        ],
        "problems": [
          {
            "id": "bal4-p1",
            "title": "Problem 1: Why Trajectories Are Asymmetric",
            "statement": "In air with drag, why is the descending side of a trajectory steeper than the ascending side?",
            "options": [
              {
                "id": "a",
                "label": "A) Air drag continuously removes forward horizontal kinetic energy throughout flight",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Gravity increases with time",
                "correct": false
              }
            ],
            "solution": [
              "Drag bleeds horizontal velocity, so the projectile falls almost vertically at the end of its arc."
            ]
          }
        ]
      },
      {
        "id": "ballistics-05",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "5. Conservation of Momentum in Variable-Mass Systems",
        "topic": "Rocket Dynamics",
        "summary": "How expelling high-speed exhaust gas pushes a rocket forward in the vacuum of space.",
        "scenario": "Rockets do NOT push against ambient air; they recoil against their own expelled exhaust propellant!",
        "intuition": "By conservation of momentum, expelling exhaust mass dm at velocity v_e imparts forward thrust to the rocket: F_thrust = ṁ · v_e = (dm/dt) · v_e.",
        "notation": [
          {
            "sym": "v_e",
            "name": "Exhaust Velocity",
            "meaning": "Effective propellant exit speed (m/s)"
          }
        ],
        "formulas": [
          {
            "label": "Rocket Thrust Equation",
            "math": "F_{thrust} = \\dot{m} · v_e + (P_e - P_a) · A_e",
            "desc": "Momentum thrust plus nozzle pressure thrust"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_v0",
            "label": "Exhaust Speed (m/s)",
            "min": 50,
            "max": 200,
            "step": 10,
            "val": 120,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "bal5-p1",
            "title": "Problem 1: Rocket Thrust in Vacuum",
            "statement": "Can a rocket engine generate thrust in the vacuum of deep space?",
            "options": [
              {
                "id": "a",
                "label": "A) Yes, thrust is generated by momentum reaction: F = ṁ · v_e",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) No, it has no air to push against",
                "correct": false
              }
            ],
            "solution": [
              "Rocket thrust is pure internal momentum exchange: F_thrust = (dm/dt) · v_e."
            ]
          }
        ]
      },
      {
        "id": "ballistics-06",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "6. Tsiolkovsky's Rocket Equation (Δv = v_e ln(m_0/m_f))",
        "topic": "Spaceflight Math",
        "summary": "The exponential tyranny of the rocket equation and mass ratios.",
        "scenario": "Why 90% of a rocket on the launch pad is propellant, not structural metal or payload.",
        "intuition": "Integrating momentum conservation over the burn yields: Δv = v_e · ln(m_0 / m_f). The natural logarithm is brutal: to gain linear Δv, mass ratio must grow exponentially!",
        "notation": [
          {
            "sym": "m_0 / m_f",
            "name": "Mass Ratio",
            "meaning": "Initial wet mass / burnout dry mass"
          }
        ],
        "formulas": [
          {
            "label": "Tsiolkovsky Rocket Equation",
            "math": "\\Delta v = v_e · \\ln\\left(\\frac{m_0}{m_f}\\right)",
            "desc": "Governs all orbital rocket mechanics"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_v0",
            "label": "Exhaust Velocity",
            "min": 20,
            "max": 200,
            "step": 10,
            "val": 100,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "bal6-p1",
            "title": "Problem 1: Calculating Rocket Delta-V",
            "statement": "A rocket with v_e = 3,000 m/s has mass ratio m_0 / m_f = 5.0. What Δv does it achieve?",
            "options": [
              {
                "id": "a",
                "label": "A) 4,828 m/s (3,000 · ln(5.0))",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 15,000 m/s",
                "correct": false
              }
            ],
            "solution": [
              "Δv = 3000 · ln(5) = 3000 · 1.6094 = 4,828 m/s = 4.83 km/s."
            ]
          }
        ]
      },
      {
        "id": "ballistics-07",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "7. Specific Impulse (I_sp) & Rocket Engine Efficiency",
        "topic": "Engine Efficiency",
        "summary": "Thrust produced per weight flow rate of fuel: v_e = I_sp · g_0.",
        "scenario": "Solid rocket boosters (260s) vs Kerosene/LOX (310s) vs Hydrolox (450s) vs Ion thrusters (3,000s).",
        "intuition": "Specific impulse I_sp measures propellant efficiency in seconds: I_sp = v_e / g_0. A higher I_sp reduces propellant mass required for a given mission Δv.",
        "notation": [
          {
            "sym": "I_{sp}",
            "name": "Specific Impulse",
            "meaning": "Propellant fuel economy in seconds (s)"
          }
        ],
        "formulas": [
          {
            "label": "Specific Impulse Relation",
            "math": "v_e = I_{sp} · g_0",
            "desc": "g_0 = 9.80665 m/s²"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_v0",
            "label": "Effective Speed",
            "min": 50,
            "max": 150,
            "step": 5,
            "val": 80,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "bal7-p1",
            "title": "Problem 1: Converting I_sp to Exhaust Velocity",
            "statement": "An engine has I_sp = 320 seconds. What is its effective exhaust velocity v_e?",
            "options": [
              {
                "id": "a",
                "label": "A) 3,138 m/s (320 · 9.80665)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 320 m/s",
                "correct": false
              }
            ],
            "solution": [
              "v_e = I_sp · g_0 = 320 · 9.80665 = 3,138.1 m/s."
            ]
          }
        ]
      },
      {
        "id": "ballistics-08",
        "trackId": "ballistics",
        "trackTitle": "Kinematics, Ballistics & Spaceflight",
        "trackIcon": "🚀",
        "title": "8. Multi-Stage Staging & Orbital Velocity Requirements",
        "topic": "Orbital Mechanics",
        "summary": "Why single-stage rockets cannot reach Low Earth Orbit (LEO requires ~9.4 km/s Δv).",
        "scenario": "Discarding empty metal propellant tanks so subsequent stages don't accelerate dead structural weight.",
        "intuition": "Dropping empty tanks resets the mass ratio m_0 / m_f for the upper stage. Staging adds the velocity increments: Δv_total = Δv_stage1 + Δv_stage2.",
        "notation": [
          {
            "sym": "Δv_{LEO}",
            "name": "Orbital Delta-V",
            "meaning": "~9.4 km/s required to reach orbit"
          }
        ],
        "formulas": [
          {
            "label": "Multi-Stage Delta-V Sum",
            "math": "\\Delta v_{total} = \\sum_{i=1}^N v_{e,i} · \\ln\\left(\\frac{m_{0,i}}{m_{f,i}}\\right)",
            "desc": "Sum of velocity increments"
          }
        ],
        "simType": "projectile_rocket",
        "controls": [
          {
            "id": "proj_v0",
            "label": "Stage 1 Speed",
            "min": 40,
            "max": 120,
            "step": 5,
            "val": 80,
            "unit": "m/s"
          }
        ],
        "problems": [
          {
            "id": "bal8-p1",
            "title": "Problem 1: Why Multistage Rockets?",
            "statement": "Why do all orbital rockets (Saturn V, Falcon 9) use multi-stage staging?",
            "options": [
              {
                "id": "a",
                "label": "A) Discarding empty dry tank mass allows the upper stage to achieve much higher Δv",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) To make the rocket taller",
                "correct": false
              }
            ],
            "solution": [
              "Dropping empty tanks resets the mass ratio m_0/m_f for the upper stage, multiplying final velocity."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "particles",
    "title": "Particle Physics & Nuclear Energy",
    "icon": "🔬",
    "badge": "Subatomic",
    "description": "The Standard Model, relativistic energy-momentum, cyclotron magnetic deflection, and radioactive half-life.",
    "capstone": {
      "id": "capstone-particles",
      "trackId": "particles",
      "title": "Capstone Project: Hospital PET Medical Cyclotron & Vault Sizer",
      "scenario": "Design a hospital cyclotron beam extraction system and concrete radiation shielding bunker to safely synthesize Fluorine-18 radiopharmaceuticals (18 MeV protons, t_½ = 110 min) with zero external dose leakage.",
      "targetMetrics": [
        {
          "label": "Extraction Orbit Radius",
          "req": "32.0 - 36.0 cm"
        },
        {
          "label": "Daily Radiopharmaceutical Yield",
          "req": ">= 45 GBq"
        },
        {
          "label": "Shielding Vault Attenuation",
          "req": ">= 10^7 factor"
        }
      ],
      "controls": [
        {
          "id": "cap_pt_b",
          "label": "Magnetic Field B (T)",
          "min": 1.4,
          "max": 2.2,
          "step": 0.05,
          "val": 1.75,
          "unit": "T"
        },
        {
          "id": "cap_pt_wall",
          "label": "Concrete Vault Wall (m)",
          "min": 1.0,
          "max": 2.5,
          "step": 0.1,
          "val": 1.6,
          "unit": "m"
        }
      ]
    },
    "lessons": [
      {
        "id": "particles-01",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "1. The Standard Model: Quarks, Leptons & Generations",
        "topic": "Subatomic Particles",
        "summary": "The 17 fundamental building blocks of all matter in the universe.",
        "scenario": "Protons and neutrons composed of Up and Down quarks bound by gluons.",
        "intuition": "Matter is made of 6 Quarks (Up, Down, Charm, Strange, Top, Bottom) and 6 Leptons (Electron, Muon, Tau, and their 3 neutrinos). Protons are (uud), neutrons are (udd).",
        "notation": [
          {
            "sym": "q_u, q_d",
            "name": "Quark Charges",
            "meaning": "Up = +2/3, Down = -1/3"
          }
        ],
        "formulas": [
          {
            "label": "Proton Quark Composition",
            "math": "p = (uud) \\implies \\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = +1",
            "desc": "Net unit positive charge"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_energy",
            "label": "Proton Energy (MeV)",
            "min": 5,
            "max": 50,
            "step": 1,
            "val": 18,
            "unit": "MeV"
          }
        ],
        "problems": [
          {
            "id": "pt1-p1",
            "title": "Problem 1: Proton Quarks",
            "statement": "What quarks make up a common proton?",
            "options": [
              {
                "id": "a",
                "label": "A) Two Up quarks and one Down quark (uud)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Two Down quarks and one Up",
                "correct": false
              }
            ],
            "solution": [
              "Proton charge = +2/3 + 2/3 - 1/3 = +1."
            ]
          }
        ]
      },
      {
        "id": "particles-02",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "2. The Four Fundamental Forces & Gauge Bosons",
        "topic": "Forces of Nature",
        "summary": "Gravity, Electromagnetism (Photon), Strong Nuclear (Gluon), Weak Nuclear (W/Z).",
        "scenario": "Why atomic nuclei stay bound together despite electrostatic proton-proton repulsion.",
        "intuition": "The Strong force (gluons) binds quarks into hadrons. Electromagnetism (photons) binds atoms. The Weak force (W±, Z⁰) mediates beta decay. Gravity mediates cosmic mass.",
        "notation": [
          {
            "sym": "W±, Z⁰",
            "name": "Weak Bosons",
            "meaning": "Massive gauge bosons mediating weak nuclear decay"
          }
        ],
        "formulas": [
          {
            "label": "Beta Minus Decay",
            "math": "n \\to p + e^- + \\bar{\\nu}_e",
            "desc": "Down quark converts into Up quark via W- boson"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_bfield",
            "label": "Magnetic Field B",
            "min": 0.5,
            "max": 3.0,
            "step": 0.1,
            "val": 1.8,
            "unit": "T"
          }
        ],
        "problems": [
          {
            "id": "pt2-p1",
            "title": "Problem 1: Force Behind Beta Decay",
            "statement": "Which fundamental force is responsible for radioactive beta decay?",
            "options": [
              {
                "id": "a",
                "label": "A) The Weak Nuclear Force (mediated by W± and Z⁰ bosons)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Gravity",
                "correct": false
              }
            ],
            "solution": [
              "The weak force allows quarks to change flavor (Down quark into Up quark), creating beta decay."
            ]
          }
        ]
      },
      {
        "id": "particles-03",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "3. Special Relativity: Time Dilation & Lorentz Factor (γ)",
        "topic": "Relativistic Mechanics",
        "summary": "Why clocks tick slower and masses increase as particles approach light speed.",
        "scenario": "GPS satellites requiring relativistic time corrections every microsecond or mapping fails by 11 km/day.",
        "intuition": "The Lorentz factor γ = 1 / √(1 - v²/c²) blows up toward infinity as v approaches c. Time dilates (Δt' = γ Δt) and relativistic momentum is p = γ m_0 v.",
        "notation": [
          {
            "sym": "γ",
            "name": "Lorentz Factor",
            "meaning": "γ = 1 / √(1 - v²/c²)"
          }
        ],
        "formulas": [
          {
            "label": "Lorentz Factor Formula",
            "math": "\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
            "desc": "Reaches 2.0 at 86.6% c"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_energy",
            "label": "Beam Kinetic Energy",
            "min": 5,
            "max": 50,
            "step": 1,
            "val": 25,
            "unit": "MeV"
          }
        ],
        "problems": [
          {
            "id": "pt3-p1",
            "title": "Problem 1: Calculating Lorentz Factor at 0.866c",
            "statement": "A proton travels at 86.6% light speed (v/c = 0.866). What is its Lorentz factor γ?",
            "options": [
              {
                "id": "a",
                "label": "A) γ = 2.0 (Time is dilated by 2×; relativistic mass is doubled!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) γ = 1.0",
                "correct": false
              }
            ],
            "solution": [
              "γ = 1 / √(1 - (0.866)²) = 1 / √(1 - 0.75) = 1 / √0.25 = 1 / 0.50 = 2.0."
            ]
          }
        ]
      },
      {
        "id": "particles-04",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "4. Invariant Relativistic Energy-Momentum: E² = (pc)² + (m₀c²)²",
        "topic": "Einstein's Equation",
        "summary": "The complete relativistic relation unifying mass, momentum, and total energy.",
        "scenario": "Massless photons having real momentum p = E / c and pushing solar sails in space.",
        "intuition": "For a stationary particle (p = 0), this reduces to E = m_0 c². For massless particles (m_0 = 0), E = p c. Relativistic mass and kinetic energy are unified in 4-momentum.",
        "notation": [
          {
            "sym": "m_0 c²",
            "name": "Rest Energy",
            "meaning": "938.27 MeV for proton, 0.511 MeV for electron"
          }
        ],
        "formulas": [
          {
            "label": "Relativistic Energy-Momentum",
            "math": "E^2 = (p · c)^2 + (m_0 · c^2)^2",
            "desc": "Invariant energy-momentum hyperboloid"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_energy",
            "label": "Energy (MeV)",
            "min": 10,
            "max": 50,
            "step": 2,
            "val": 18,
            "unit": "MeV"
          }
        ],
        "problems": [
          {
            "id": "pt4-p1",
            "title": "Problem 1: Rest Energy Limit",
            "statement": "If a particle has rest mass m_0 and is at rest (p = 0), what does E² = (pc)² + (m_0c²)² reduce to?",
            "options": [
              {
                "id": "a",
                "label": "A) E = m_0 · c² (The iconic mass-energy equivalence!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) E = 0",
                "correct": false
              }
            ],
            "solution": [
              "Setting momentum p = 0 gives E = m_0 c²."
            ]
          }
        ]
      },
      {
        "id": "particles-05",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "5. Cyclotron Particle Acceleration: Gyroradius (r = mv/qB)",
        "topic": "Particle Accelerators",
        "summary": "How magnetic fields steer charged ions in expanding circular paths.",
        "scenario": "Medical cyclotrons synthesizing cancer-imaging isotopes inside hospital basements.",
        "intuition": "Lorentz force F = q(v × B) provides centripetal acceleration: q v B = m v² / r. The orbit radius is r = (m v) / (q B) = p / (q B). At relativistic speeds: r = (γ m_0 v) / (q B).",
        "notation": [
          {
            "sym": "r",
            "name": "Larmor Gyroradius",
            "meaning": "Orbit radius in magnetic field (m)"
          }
        ],
        "formulas": [
          {
            "label": "Cyclotron Radius Formula",
            "math": "r = \\frac{p}{q · B} = \\frac{\\gamma · m_0 · v}{q · B}",
            "desc": "Bending radius under Lorentz force"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_bfield",
            "label": "Magnetic Field B",
            "min": 0.5,
            "max": 3.0,
            "step": 0.1,
            "val": 1.8,
            "unit": "T"
          },
          {
            "id": "pt_energy",
            "label": "Proton Energy",
            "min": 5,
            "max": 40,
            "step": 1,
            "val": 18,
            "unit": "MeV"
          }
        ],
        "problems": [
          {
            "id": "pt5-p1",
            "title": "Problem 1: Bending Radius in 1.5 T Field",
            "statement": "A proton (q = 1.6e-19 C, m = 1.67e-27 kg) moves at 3.0e7 m/s in B = 1.5 T. What is orbit radius r?",
            "options": [
              {
                "id": "a",
                "label": "A) 0.209 meters (20.9 cm radius)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 2.09 meters",
                "correct": false
              }
            ],
            "solution": [
              "r = (m · v) / (q · B) = (1.67e-27 · 3.0e7) / (1.60e-19 · 1.5) = 5.01e-20 / 2.40e-19 = 0.2087 m."
            ]
          }
        ]
      },
      {
        "id": "particles-06",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "6. Relativistic Synchrotrons & RF Frequency Modulation",
        "topic": "High Energy Machines",
        "summary": "Why simple cyclotrons fail above 20 MeV due to relativistic mass increase.",
        "scenario": "The Large Hadron Collider (LHC) accelerating protons to 99.999999% light speed across a 27 km ring.",
        "intuition": "In classic cyclotrons, cyclotron frequency ω = qB/m is constant. But relativistic mass dilation γ increases the orbital period, causing particles to arrive late at the RF accelerating gap.",
        "notation": [
          {
            "sym": "ω_c",
            "name": "Cyclotron Frequency",
            "meaning": "ω = qB / (γ m)"
          }
        ],
        "formulas": [
          {
            "label": "Relativistic Cyclotron Frequency",
            "math": "\\omega = \\frac{q · B}{\\gamma · m_0}",
            "desc": "Drops as energy and γ increase"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_energy",
            "label": "Energy (MeV)",
            "min": 10,
            "max": 50,
            "step": 2,
            "val": 30,
            "unit": "MeV"
          }
        ],
        "problems": [
          {
            "id": "pt6-p1",
            "title": "Problem 1: Relativistic RF Desynchronization",
            "statement": "Why must synchrotron radio-frequency cavity frequencies vary as particles accelerate?",
            "options": [
              {
                "id": "a",
                "label": "A) Relativistic mass dilation γ increases orbit period, causing particles to lag fixed RF",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) To save electricity",
                "correct": false
              }
            ],
            "solution": [
              "Relativistic mass dilation causes particles to take longer per revolution, requiring frequency modulation."
            ]
          }
        ]
      },
      {
        "id": "particles-07",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "7. Radioactive Decay Kinetics & Half-Life (N(t) = N_0 (1/2)^(t/t_½))",
        "topic": "Nuclear Kinetics",
        "summary": "Exponential decay of unstable isotopes.",
        "scenario": "Dating ancient archaeological artifacts using Carbon-14 (half-life = 5,730 years).",
        "intuition": "Nuclear decay is a Poisson process. The number of remaining undecayed nuclei follows N(t) = N_0 e^{-λ t} = N_0 (1/2)^{t / t_{1/2}}, where decay constant is λ = ln(2) / t_{1/2}.",
        "notation": [
          {
            "sym": "t_{1/2}",
            "name": "Half-Life",
            "meaning": "Time for 50% of sample to decay"
          }
        ],
        "formulas": [
          {
            "label": "Radioactive Decay Law",
            "math": "N(t) = N_0 · \\left(\\frac{1}{2}\\right)^{\\frac{t}{t_{1/2}}}",
            "desc": "Exponential population decay"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_halflife",
            "label": "Half-Life (min)",
            "min": 10,
            "max": 300,
            "step": 10,
            "val": 110,
            "unit": "min"
          },
          {
            "id": "pt_time_elap",
            "label": "Elapsed Time (min)",
            "min": 0,
            "max": 600,
            "step": 15,
            "val": 220,
            "unit": "min"
          }
        ],
        "problems": [
          {
            "id": "pt7-p1",
            "title": "Problem 1: Fluorine-18 Decay",
            "statement": "Fluorine-18 has a half-life of 110 minutes. What percentage remains after 330 minutes (3 half-lives)?",
            "options": [
              {
                "id": "a",
                "label": "A) 12.5% (0.5³ = 1/8)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 33.3%",
                "correct": false
              }
            ],
            "solution": [
              "Remaining fraction = (1/2)³ = 1/8 = 0.125 = 12.5%."
            ]
          }
        ]
      },
      {
        "id": "particles-08",
        "trackId": "particles",
        "trackTitle": "Particle Physics & Nuclear Energy",
        "trackIcon": "🔬",
        "title": "8. Nuclear Binding Energy Curve: Fission vs Fusion",
        "topic": "Nuclear Energy",
        "summary": "Iron-56 sits at the absolute peak of binding energy per nucleon.",
        "scenario": "Nuclear power plants splitting Uranium-235 (fission) vs stars fusing Hydrogen into Helium (fusion).",
        "intuition": "Binding energy per nucleon increases from Hydrogen up to Iron-56 (8.8 MeV/nucleon), then drops slowly toward Uranium. Fusing light elements or splitting heavy elements releases mass deficit Δm as energy E = Δm c².",
        "notation": [
          {
            "sym": "Δm",
            "name": "Mass Defect",
            "meaning": "Difference between sum of individual nucleon masses and bound nucleus mass"
          }
        ],
        "formulas": [
          {
            "label": "Nuclear Binding Energy",
            "math": "E_b = \\Delta m · c^2 = [Z · m_p + (A - Z) · m_n - m_{nucleus}] · c^2",
            "desc": "Peak stability at Iron-56"
          }
        ],
        "simType": "particle_cyclotron",
        "controls": [
          {
            "id": "pt_energy",
            "label": "Binding Energy (MeV)",
            "min": 5,
            "max": 25,
            "step": 1,
            "val": 18,
            "unit": "MeV"
          }
        ],
        "problems": [
          {
            "id": "pt8-p1",
            "title": "Problem 1: Energy from Fusion vs Fission",
            "statement": "Why does fusing hydrogen release energy while fusing iron absorbs energy?",
            "options": [
              {
                "id": "a",
                "label": "A) Hydrogen has lower binding energy per nucleon than helium; iron is already at peak stability",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Iron is cold",
                "correct": false
              }
            ],
            "solution": [
              "Elements lighter than iron release energy by fusing; elements heavier than iron release energy by fission."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "math_notation",
    "title": "The Engineer's Math & Notation Decoder",
    "icon": "📐",
    "badge": "Mathematical Tools",
    "description": "Demystifying the Greek alphabet, Nabla (∇), gradient, divergence, curl, line integrals, and ODEs.",
    "capstone": {
      "id": "capstone-math_notation",
      "trackId": "math_notation",
      "title": "Capstone Project: Multi-Physics Field Solver & Divergence/Curl Analyzer",
      "scenario": "Analyze a 2D velocity vector field v(x,y) = [-y, x] + [x, y]. Calculate divergence (sources/sinks) and curl (vorticity/swirl) and determine if the fluid is incompressible and irrotational.",
      "targetMetrics": [
        {
          "label": "Field Divergence (∇ · v)",
          "req": "2.0 (Mass source)"
        },
        {
          "label": "Field Vorticity (∇ × v)",
          "req": "2.0 k (Rotational)"
        },
        {
          "label": "Conservative Field Check",
          "req": "Non-conservative"
        }
      ],
      "controls": [
        {
          "id": "cap_math_scale",
          "label": "Field Scale Factor",
          "min": 1,
          "max": 10,
          "step": 1,
          "val": 2,
          "unit": "×"
        },
        {
          "id": "cap_math_rot",
          "label": "Vorticity Bias",
          "min": -5,
          "max": 5,
          "step": 0.5,
          "val": 1.0,
          "unit": ""
        }
      ]
    },
    "lessons": [
      {
        "id": "math_notation-01",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "1. The Greek Alphabet in Engineering: Master Overview",
        "topic": "Greek Notation",
        "summary": "Why engineers use Greek symbols for stresses, strains, angles, and constants.",
        "scenario": "Decoding technical research papers, standards, and equations with total confidence.",
        "intuition": "Engineers use Greek letters as standardized shorthand: σ for normal stress, τ for shear stress/torque, ε for strain, ρ for density, μ for viscosity/friction, ω for angular frequency, λ for wavelength.",
        "notation": [
          {
            "sym": "σ, τ, ε, ρ, μ, ω, λ",
            "name": "Greek Engineering Standard",
            "meaning": "Universal shorthand symbols"
          }
        ],
        "formulas": [
          {
            "label": "Greek Symbol Equivalence",
            "math": "\\sigma = \\frac{F}{A}, \\quad \\tau = \\frac{T r}{J}, \\quad \\omega = 2\\pi f",
            "desc": "Physical variable conventions"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_freq",
            "label": "Frequency ω",
            "min": 1,
            "max": 10,
            "step": 0.5,
            "val": 5,
            "unit": "rad/s"
          }
        ],
        "problems": [
          {
            "id": "mat1-p1",
            "title": "Problem 1: Standard Stress Notation",
            "statement": "What Greek letters traditionally represent normal stress, shear stress, and shear strain?",
            "options": [
              {
                "id": "a",
                "label": "A) σ (Sigma) = normal stress, τ (Tau) = shear stress, γ (Gamma) = shear strain",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) α, β, δ",
                "correct": false
              }
            ],
            "solution": [
              "Standard mechanical/civil convention: σ (normal), τ (shear), γ (shear strain)."
            ]
          }
        ]
      },
      {
        "id": "math_notation-02",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "2. The Del / Nabla Operator (∇): Gradient as Steepest Ascent",
        "topic": "Vector Calculus",
        "summary": "∇f = [∂f/∂x, ∂f/∂y, ∂f/∂z]: a vector pointing uphill toward maximum increase.",
        "scenario": "Heat conduction: Fourier's law q = -k ∇T shows heat flows directly opposite the temperature gradient.",
        "intuition": "The Nabla operator ∇ represents spatial differentiation. When applied to a scalar field T(x,y,z), the gradient ∇T is a vector pointing in the direction of steepest rate of increase, with magnitude equal to the slope.",
        "notation": [
          {
            "sym": "∇",
            "name": "Nabla / Del Operator",
            "meaning": "Spatial vector differential: [∂/∂x, ∂/∂y, ∂/∂z]"
          }
        ],
        "formulas": [
          {
            "label": "Gradient Vector",
            "math": "\\nabla T = \\frac{\\partial T}{\\partial x}\\hat{\\mathbf{i}} + \\frac{\\partial T}{\\partial y}\\hat{\\mathbf{j}} + \\frac{\\partial T}{\\partial z}\\hat{\\mathbf{k}}",
            "desc": "Direction of fastest increase"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_amp",
            "label": "Gradient Amplitude",
            "min": 10,
            "max": 100,
            "step": 5,
            "val": 50,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "mat2-p1",
            "title": "Problem 1: Gradient of 2D Temperature Field",
            "statement": "If temperature is T(x,y) = x² + y², what is the gradient vector ∇T at point (2, 3)?",
            "options": [
              {
                "id": "a",
                "label": "A) ∇T = [4, 6]",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) ∇T = [2, 3]",
                "correct": false
              }
            ],
            "solution": [
              "∂T/∂x = 2x = 4; ∂T/∂y = 2y = 6. Gradient vector is [4, 6]."
            ]
          }
        ]
      },
      {
        "id": "math_notation-03",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "3. Divergence (∇ · v): Flux Outflow & Incompressibility",
        "topic": "Field Sources & Sinks",
        "summary": "Does fluid or field create outward flux (>0 source) or disappear inward (<0 sink)?",
        "scenario": "Incompressible aerodynamics: ∇ · v = 0 proves that air density remains constant along streamlines.",
        "intuition": "The dot product of del with a vector field measures the net outward flux per unit volume: ∇ · v = ∂v_x/∂x + ∂v_y/∂y + ∂v_z/∂z. If ∇ · v = 0, the flow is incompressible.",
        "notation": [
          {
            "sym": "∇ · v",
            "name": "Divergence",
            "meaning": "Scalar measure of source/sink density (1/s)"
          }
        ],
        "formulas": [
          {
            "label": "Incompressibility Condition",
            "math": "\\nabla \\cdot \\mathbf{v} = 0",
            "desc": "No mass created or destroyed in control volume"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_freq",
            "label": "Frequency",
            "min": 1,
            "max": 4,
            "step": 0.2,
            "val": 2,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "mat3-p1",
            "title": "Problem 1: Physical Meaning of ∇ · v = 0",
            "statement": "If a velocity field has ∇ · v = 0 everywhere, what does this physically prove?",
            "options": [
              {
                "id": "a",
                "label": "A) The fluid is incompressible; mass cannot accumulate or disappear at any point",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) The fluid is stationary",
                "correct": false
              }
            ],
            "solution": [
              "Zero divergence means whatever volume enters a box must leave it: incompressible flow."
            ]
          }
        ]
      },
      {
        "id": "math_notation-04",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "4. Curl (∇ × v): Microscopic Swirl & Vorticity",
        "topic": "Field Rotation",
        "summary": "Would a tiny paddle wheel placed in the fluid spin?",
        "scenario": "Faraday's law ∇ × E = -∂B/∂t: changing magnetic fields generate curling electric fields.",
        "intuition": "The cross product ∇ × v measures the local circulation density or angular velocity of a vector field. If ∇ × v = 0, the field is irrotational and can be expressed as the gradient of a scalar potential.",
        "notation": [
          {
            "sym": "∇ × v",
            "name": "Curl (Vorticity)",
            "meaning": "Microscopic rotation vector (rad/s)"
          }
        ],
        "formulas": [
          {
            "label": "Curl of Vector Field",
            "math": "\\nabla \\times \\mathbf{v} = \\det \\begin{bmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z} \\\\ v_x & v_y & v_z \\end{bmatrix}",
            "desc": "Rotational circulation"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_amp",
            "label": "Vorticity Scale",
            "min": 10,
            "max": 80,
            "step": 5,
            "val": 40,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "mat4-p1",
            "title": "Problem 1: Irrotational Fields",
            "statement": "If a vector field has ∇ × v = 0 everywhere, what is the field called?",
            "options": [
              {
                "id": "a",
                "label": "A) Irrotational (Conservative; can be expressed as gradient of a scalar potential!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Viscous",
                "correct": false
              }
            ],
            "solution": [
              "Curl-free fields are irrotational and conservative (like gravity and static electric fields)."
            ]
          }
        ]
      },
      {
        "id": "math_notation-05",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "5. The Laplacian Operator (∇²): Spatial Curvature & Diffusion",
        "topic": "Diffusion Equations",
        "summary": "∇²f = ∂²f/∂x² + ∂²f/∂y² + ∂²f/∂z²: comparing a point to the average of its neighbors.",
        "scenario": "Steady-state heat distribution and Laplace's equation for electrostatic potential ∇²V = 0.",
        "intuition": "The Laplacian ∇²f is the divergence of the gradient. In heat flow ∂T/∂t = α ∇²T: if a point is colder than its neighbors (∇²T > 0), temperature increases over time.",
        "notation": [
          {
            "sym": "∇²",
            "name": "Laplacian Operator",
            "meaning": "Divergence of gradient: ∇ · ∇ (1/m²)"
          }
        ],
        "formulas": [
          {
            "label": "Laplace's Equation",
            "math": "\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = 0",
            "desc": "Steady-state potential in charge-free region"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_freq",
            "label": "Frequency",
            "min": 1,
            "max": 4,
            "step": 0.2,
            "val": 1.5,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "mat5-p1",
            "title": "Problem 1: Steady-State Heat Equation",
            "statement": "What physical equation governs steady-state heat conduction without internal heat generation?",
            "options": [
              {
                "id": "a",
                "label": "A) Laplace's Equation: ∇²T = 0",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) E = mc²",
                "correct": false
              }
            ],
            "solution": [
              "When heat flow balances in steady state, spatial concavity ∇²T = 0."
            ]
          }
        ]
      },
      {
        "id": "math_notation-06",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "6. Line & Closed Contour Integrals (∮ F · dr)",
        "topic": "Circulation & Work",
        "summary": "Adding up force components along a travel path: work W = ∫ F · dr.",
        "scenario": "Kirchhoff's Voltage Law: ∮ E · dl = 0 around any closed circuit loop in electrostatics.",
        "intuition": "A line integral accumulates the tangential component of a vector field along a curve. For a closed loop (∮), in a conservative field (gravity, electrostatics), the integral is identically zero.",
        "notation": [
          {
            "sym": "∮",
            "name": "Closed Contour Integral",
            "meaning": "Line integral around a complete closed loop"
          }
        ],
        "formulas": [
          {
            "label": "Work Line Integral",
            "math": "W = \\int_C \\mathbf{F} · d\\mathbf{r}",
            "desc": "Accumulated work along path C"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_amp",
            "label": "Field Loop",
            "min": 10,
            "max": 60,
            "step": 5,
            "val": 30,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "mat6-p1",
            "title": "Problem 1: Closed Loop in Gravity Field",
            "statement": "What is the value of ∮ F · dr around any closed loop in a conservative gravity field?",
            "options": [
              {
                "id": "a",
                "label": "A) Exactly ZERO (net work done hiking in a closed loop back to start is zero!)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Infinite",
                "correct": false
              }
            ],
            "solution": [
              "In any conservative field, the closed loop line integral ∮ is identically zero."
            ]
          }
        ]
      },
      {
        "id": "math_notation-07",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "7. Summation (Σ) & Product (Π) Operators in Engineering",
        "topic": "Discrete Mathematics",
        "summary": "Looping summations in statics equilibrium and product reliability in safety systems.",
        "scenario": "Calculating total aircraft flight control reliability R_sys = Π R_i from individual subsystem failure probabilities.",
        "intuition": "Capital Sigma (Σ) means 'loop and add'. Capital Pi (Π) means 'loop and multiply'. In system reliability, if components fail independently, overall reliability is the product of individual reliabilities.",
        "notation": [
          {
            "sym": "Σ",
            "name": "Capital Sigma",
            "meaning": "Summation operator"
          },
          {
            "sym": "Π",
            "name": "Capital Pi",
            "meaning": "Product operator"
          }
        ],
        "formulas": [
          {
            "label": "System Reliability Formula",
            "math": "R_{system} = \\prod_{i=1}^n R_i = R_1 · R_2 · \\dots · R_n",
            "desc": "Reliability of independent series components"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_freq",
            "label": "Rate",
            "min": 1,
            "max": 4,
            "step": 0.2,
            "val": 2,
            "unit": ""
          }
        ],
        "problems": [
          {
            "id": "mat7-p1",
            "title": "Problem 1: Three Redundant Sensors",
            "statement": "If an aircraft has 3 independent safety sensors each with 99% reliability (0.99), what is R_sys?",
            "options": [
              {
                "id": "a",
                "label": "A) 0.970 (0.99 · 0.99 · 0.99 = 97.0% overall reliability)",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) 0.990",
                "correct": false
              }
            ],
            "solution": [
              "System reliability of series components is the product Π: 0.99³ = 0.970299."
            ]
          }
        ]
      },
      {
        "id": "math_notation-08",
        "trackId": "math_notation",
        "trackTitle": "The Engineer's Math & Notation Decoder",
        "trackIcon": "📐",
        "title": "8. Differential Equations: Physical Intuition for ODEs",
        "topic": "Dynamic Modeling",
        "summary": "Relating a function to its rates of change: m·ẍ + c·ẋ + k·x = F(t).",
        "scenario": "Vibrations in car suspensions, aircraft wing flutter, and RLC electrical oscillations.",
        "intuition": "In m ẍ + c ẋ + k x = F(t): m ẍ is inertia resisting acceleration, c ẋ is damping resisting velocity, and k x is spring restoring force resisting position.",
        "notation": [
          {
            "sym": "ẋ, ẍ",
            "name": "Newtonian Dot Notation",
            "meaning": "ẋ = dx/dt (velocity), ẍ = d²x/dt² (acceleration)"
          }
        ],
        "formulas": [
          {
            "label": "Harmonic Oscillator ODE",
            "math": "m · \\ddot{x} + c · \\dot{x} + k · x = F(t)",
            "desc": "Universal second-order dynamic equation"
          }
        ],
        "simType": "maxwell_wave",
        "controls": [
          {
            "id": "em_freq",
            "label": "Frequency ω",
            "min": 1,
            "max": 6,
            "step": 0.2,
            "val": 3,
            "unit": "rad/s"
          }
        ],
        "problems": [
          {
            "id": "mat8-p1",
            "title": "Problem 1: Meaning of c·ẋ Term",
            "statement": "In the classic oscillator ODE m·ẍ + c·ẋ + k·x = 0, what physical mechanism does c·ẋ represent?",
            "options": [
              {
                "id": "a",
                "label": "A) Viscous damping dissipation force proportional to velocity ẋ = dx/dt",
                "correct": true
              },
              {
                "id": "b",
                "label": "B) Spring stiffness",
                "correct": false
              }
            ],
            "solution": [
              "c · ẋ is damping (shock absorber resisting speed); k · x is spring stiffness resisting position."
            ]
          }
        ]
      }
    ]
  }
];

window.ALL_LESSONS_DATA = [
  {
    "id": "aero-01",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "1. Air Properties: Density, Altitude & Viscosity",
    "topic": "Atmospheric Physics",
    "summary": "Why density drops with elevation and temperature, and how it impacts flight.",
    "scenario": "A quadcopter flies in Durban at sea level (1.225 kg/m³), but in Johannesburg at 1,600m elevation the motors overheat and battery drains 20% faster. Air density dropped by ~18%!",
    "intuition": "Air is a compressible gas. Density ρ = P/(RT) dictates how many kilograms of air molecules your wing or propeller deflects per second. At higher altitude or temperature, fewer air molecules exist per cubic meter, requiring higher flight speed and rotor RPM to maintain lift.",
    "notation": [
      {
        "sym": "ρ",
        "name": "Rho (Air Density)",
        "meaning": "Mass per unit volume (kg/m³; sea level = 1.225 kg/m³)"
      },
      {
        "sym": "P",
        "name": "Pressure",
        "meaning": "Atmospheric pressure (Pa)"
      }
    ],
    "formulas": [
      {
        "label": "Ideal Gas Law for Air",
        "math": "ρ = \\frac{P}{R · T}",
        "desc": "R = 287.05 J/(kg·K) for air"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Airspeed v",
        "min": 10,
        "max": 60,
        "step": 2,
        "val": 25,
        "unit": "m/s"
      },
      {
        "id": "aero_aoa",
        "label": "AoA α",
        "min": 0,
        "max": 12,
        "step": 0.5,
        "val": 3,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "a1-p1",
        "title": "Problem 1: Density at High Elevation",
        "statement": "At 1,600m altitude (P = 83.5 kPa, T = 25°C = 298.15 K), calculate air density ρ.",
        "options": [
          {
            "id": "a",
            "label": "A) 0.976 kg/m³ (≈20% less dense than sea level)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 1.225 kg/m³",
            "correct": false
          }
        ],
        "solution": [
          "ρ = P / (R · T) = 83,500 / (287.05 · 298.15) = 0.9756 kg/m³ ≈ 0.976 kg/m³."
        ]
      }
    ]
  },
  {
    "id": "aero-02",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "2. Airfoil Anatomy: Camber, Chord & Thickness",
    "topic": "Airfoil Geometry",
    "summary": "How the mean camber line and leading edge radius govern aerodynamic behavior.",
    "scenario": "A 3D-printed RC airplane with a symmetrical wing (NACA 0012) produces zero lift at 0° pitch. Adding 2% camber allows it to cruise level without pitching up.",
    "intuition": "The chord line connects leading and trailing edges. The mean camber line curves between upper and lower surfaces. Cambered airfoils deflect oncoming air downward even when pointed straight ahead, producing lift at zero geometric pitch.",
    "notation": [
      {
        "sym": "c",
        "name": "Chord Length",
        "meaning": "Straight line distance from leading to trailing edge (m)"
      },
      {
        "sym": "t/c",
        "name": "Thickness Ratio",
        "meaning": "Max thickness divided by chord"
      }
    ],
    "formulas": [
      {
        "label": "NACA Camber Parabola",
        "math": "z_c(x) = \\frac{m}{p^2}(2px - x^2)",
        "desc": "Camber curve"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Airspeed",
        "min": 10,
        "max": 50,
        "step": 2,
        "val": 25,
        "unit": "m/s"
      },
      {
        "id": "aero_aoa",
        "label": "AoA α",
        "min": -4,
        "max": 12,
        "step": 0.5,
        "val": 2,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "a2-p1",
        "title": "Problem 1: Decoding NACA 2412",
        "statement": "What do the digits '2412' represent in the NACA 2412 airfoil?",
        "options": [
          {
            "id": "a",
            "label": "A) 2% max camber, at 40% chord, 12% max thickness",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 24 degrees sweep, 12m span",
            "correct": false
          }
        ],
        "solution": [
          "Digit 1 (2) = 2% max camber. Digit 2 (4) = position at 40% chord. Digits 3 & 4 (12) = 12% max thickness."
        ]
      }
    ]
  },
  {
    "id": "aero-03",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "3. Dynamic Pressure & The Universal Lift Equation",
    "topic": "Lift Mechanics",
    "summary": "Why lift scales with velocity squared (v²), and sizing wing area.",
    "scenario": "A pilot accelerates from 50 knots to 100 knots (2× speed). Lift does not double — it quadruples (4×)! Dynamic pressure q = 1/2 ρ v² rules flight.",
    "intuition": "Dynamic pressure q represents the kinetic energy density of moving air. A wing converts a fraction C_L of that pressure into vertical lifting force: L = 1/2 ρ v² S C_L. Because velocity is squared, high-speed aircraft need tiny wings while gliders need huge wings.",
    "notation": [
      {
        "sym": "q",
        "name": "Dynamic Pressure",
        "meaning": "Kinetic energy per volume: 0.5 · ρ · v² (Pa)"
      },
      {
        "sym": "L",
        "name": "Lift Force",
        "meaning": "Total upward aerodynamic force (N)"
      },
      {
        "sym": "S",
        "name": "Wing Area",
        "meaning": "Planform area (m²)"
      }
    ],
    "formulas": [
      {
        "label": "Universal Lift Equation",
        "math": "L = \\frac{1}{2} · \\rho · v^2 · S · C_L",
        "desc": "Scales quadratically with airspeed v²"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Airspeed v",
        "min": 10,
        "max": 80,
        "step": 2,
        "val": 35,
        "unit": "m/s"
      },
      {
        "id": "aero_area",
        "label": "Wing Area S",
        "min": 0.5,
        "max": 8,
        "step": 0.25,
        "val": 2.4,
        "unit": "m²"
      }
    ],
    "problems": [
      {
        "id": "a3-p1",
        "title": "Problem 1: Sizing Cruise Lift",
        "statement": "A 200 kg UAV (W = 1,962 N) flies at sea level (ρ = 1.225) at v = 30 m/s with S = 3.0 m². What lift coefficient C_L is required?",
        "options": [
          {
            "id": "a",
            "label": "A) C_L = 1.186",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) C_L = 0.350",
            "correct": false
          }
        ],
        "solution": [
          "q = 0.5 · 1.225 · (30)² = 551.25 Pa. C_L = L / (q · S) = 1,962 / (551.25 · 3.0) = 1.186."
        ]
      }
    ]
  },
  {
    "id": "aero-04",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "4. Downwash & Momentum Deflection (Newton's 3rd Law)",
    "topic": "Lift Physical Mechanism",
    "summary": "How wings deflect thousands of kilograms of air downward to stay aloft.",
    "scenario": "A low-flying Boeing 777 visibly flattens runway grass. Wings do not float on magic; they fling tons of air downwards every second by Newton's Third Law (F = dp/dt).",
    "intuition": "Bernoulli's pressure reduction above the wing and Newton's downwash reaction are the exact same physics. Deflecting oncoming air downward at velocity w imparts downward momentum. The upward reactive force on the wing is L = ṁ · w.",
    "notation": [
      {
        "sym": "w",
        "name": "Downwash Velocity",
        "meaning": "Downward velocity imparted to air (m/s)"
      },
      {
        "sym": "ṁ",
        "name": "Mass Flow Rate",
        "meaning": "Kilograms of air deflected per second (kg/s)"
      }
    ],
    "formulas": [
      {
        "label": "Momentum Lift Relation",
        "math": "L = \\dot{m} · w",
        "desc": "Mass flow rate times downwash velocity"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Airspeed v",
        "min": 15,
        "max": 60,
        "step": 2,
        "val": 30,
        "unit": "m/s"
      },
      {
        "id": "aero_aoa",
        "label": "AoA α",
        "min": 2,
        "max": 14,
        "step": 1,
        "val": 8,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "a4-p1",
        "title": "Problem 1: Air Mass Deflected",
        "statement": "An airliner of mass 70,000 kg (W = 686,700 N) cruises at 240 m/s with downwash w = 4.5 m/s. How much air is deflected downward each second?",
        "options": [
          {
            "id": "a",
            "label": "A) 152,600 kg/s (over 150 metric tons/sec!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 700 kg/s",
            "correct": false
          }
        ],
        "solution": [
          "ṁ = L / w = 686,700 N / 4.5 m/s = 152,600 kg/s."
        ]
      }
    ]
  },
  {
    "id": "aero-05",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "5. Lift Coefficient Slope: The 2π Rule",
    "topic": "Thin Airfoil Theory",
    "summary": "Thin airfoil theory derivation of dC_L/dα ≈ 0.11 per degree.",
    "scenario": "In wind tunnel testing, almost all streamlined airfoils show the exact same lift slope: dC_L/dα ≈ 2π per radian. Every degree of pitch adds roughly 0.11 to C_L.",
    "intuition": "In potential flow theory, circulation around a thin flat plate or camber line generates a lift slope of exactly 2π rad⁻¹. Since 1 radian = 57.3°, 2π / 57.3 ≈ 0.1097 ≈ 0.11 per degree up to stall.",
    "notation": [
      {
        "sym": "a_0",
        "name": "Lift Curve Slope",
        "meaning": "dC_L / dα (≈ 2π rad⁻¹ ≈ 0.11 deg⁻¹)"
      }
    ],
    "formulas": [
      {
        "label": "Linear Lift Slope",
        "math": "C_L(\\alpha) = a_0 · (\\alpha - \\alpha_0)",
        "desc": "Valid up to stall angle"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_aoa",
        "label": "AoA α (°)",
        "min": -4,
        "max": 14,
        "step": 0.5,
        "val": 5,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "a5-p1",
        "title": "Problem 1: Predicting Lift at 6° AoA",
        "statement": "An airfoil with α_0 = -2° and slope 0.105/deg is pitched to α = 6°. What is C_L?",
        "options": [
          {
            "id": "a",
            "label": "A) C_L = 0.84",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) C_L = 0.42",
            "correct": false
          }
        ],
        "solution": [
          "C_L = 0.105 · (6 - (-2)) = 0.105 · 8 = 0.84."
        ]
      }
    ]
  },
  {
    "id": "aero-06",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "6. The Boundary Layer & Reynolds Number",
    "topic": "Viscous Aerodynamics",
    "summary": "Laminar vs turbulent boundary layer transition and why golf balls have dimples.",
    "scenario": "Dimples on a golf ball trip the boundary layer into turbulent flow, which delays separation and cuts pressure drag in half, doubling flight distance!",
    "intuition": "Air directly touching the wing has zero velocity (no-slip condition). The boundary layer is the thin region where speed transitions up to freestream. Reynolds number Re = (ρ v x)/μ determines whether this layer remains smooth laminar (low friction, easily separates) or turbulent (higher friction, resists separation).",
    "notation": [
      {
        "sym": "Re",
        "name": "Reynolds Number",
        "meaning": "Inertial / viscous forces: Re = (ρ v x) / μ"
      }
    ],
    "formulas": [
      {
        "label": "Reynolds Number",
        "math": "Re = \\frac{\\rho · v · c}{\\mu}",
        "desc": "Governs boundary layer state"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Airspeed v",
        "min": 5,
        "max": 60,
        "step": 5,
        "val": 25,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "a6-p1",
        "title": "Problem 1: UAV Reynolds Number",
        "statement": "A drone flies at 20 m/s with chord c = 0.3m (ρ = 1.225, μ = 1.81e-5). What is Re?",
        "options": [
          {
            "id": "a",
            "label": "A) Re ≈ 406,000",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Re ≈ 40,000",
            "correct": false
          }
        ],
        "solution": [
          "Re = (1.225 · 20 · 0.3) / 1.81e-5 = 7.35 / 1.81e-5 = 406,077 ≈ 406k."
        ]
      }
    ]
  },
  {
    "id": "aero-07",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "7. Skin Friction Drag vs Form (Pressure) Drag",
    "topic": "Parasite Drag",
    "summary": "The fundamental trade-off between surface shear and wake pressure deficits.",
    "scenario": "A flat plate perpendicular to flow has 10× more drag than a streamlined teardrop of identical thickness. Streamlining eliminates form drag, leaving only skin friction.",
    "intuition": "Total parasitic drag C_{D,0} is the sum of skin friction (viscous shear on wetted area) and form drag (suction vacuum behind bluff bodies caused by flow separation).",
    "notation": [
      {
        "sym": "C_{D,0}",
        "name": "Parasite Drag Coeff",
        "meaning": "Zero-lift drag factor"
      }
    ],
    "formulas": [
      {
        "label": "Parasite Drag Equation",
        "math": "D_0 = \\frac{1}{2} · \\rho · v^2 · S · C_{D,0}",
        "desc": "Scales with v²"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Speed v",
        "min": 10,
        "max": 70,
        "step": 2,
        "val": 35,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "a7-p1",
        "title": "Problem 1: Parasite Drag Quadrupling",
        "statement": "When an airplane accelerates from 40 m/s to 80 m/s, what happens to parasite drag?",
        "options": [
          {
            "id": "a",
            "label": "A) Increases by 4× (velocity squared)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Doubles",
            "correct": false
          }
        ],
        "solution": [
          "Because D_0 ∝ v², (80/40)² = 2² = 4. Drag quadruples!"
        ]
      }
    ]
  },
  {
    "id": "aero-08",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "8. Induced Drag & Aspect Ratio (Wingtip Vortices)",
    "topic": "3D Wing Aerodynamics",
    "summary": "Why gliders have long skinny wings and induced drag scales with 1/AR.",
    "scenario": "High pressure beneath a 3D wing leaks around the tips into low pressure on top, creating swirling wingtip vortices that tilt lift backward, creating Induced Drag.",
    "intuition": "Induced drag coefficient C_{D,i} = C_L² / (π e AR). Higher Aspect Ratio (AR = b² / S) minimizes wingtip area, dramatically reducing induced drag at slow flight speeds.",
    "notation": [
      {
        "sym": "AR",
        "name": "Aspect Ratio",
        "meaning": "Wingspan squared divided by area: AR = b² / S"
      },
      {
        "sym": "C_{D,i}",
        "name": "Induced Drag Coeff",
        "meaning": "Drag penalty of producing lift"
      }
    ],
    "formulas": [
      {
        "label": "Induced Drag Equation",
        "math": "C_{D,i} = \\frac{C_L^2}{\\pi · e · AR}",
        "desc": "Inversely proportional to Aspect Ratio AR"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Airspeed v",
        "min": 15,
        "max": 60,
        "step": 2,
        "val": 30,
        "unit": "m/s"
      },
      {
        "id": "aero_aoa",
        "label": "AoA α",
        "min": 2,
        "max": 12,
        "step": 1,
        "val": 6,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "a8-p1",
        "title": "Problem 1: Doubling Aspect Ratio",
        "statement": "If a wing's Aspect Ratio is increased from 5 to 10 at constant lift C_L, induced drag:",
        "options": [
          {
            "id": "a",
            "label": "A) Drops by 50% (halved!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Drops by 10%",
            "correct": false
          }
        ],
        "solution": [
          "C_{D,i} is inversely proportional to AR. Doubling AR cuts induced drag by 50%."
        ]
      }
    ]
  },
  {
    "id": "aero-09",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "9. Aerodynamic Stall: Critical Angle of Attack",
    "topic": "Flight Envelopes",
    "summary": "Why wings stall at a fixed angle (not a fixed airspeed), and recovery dynamics.",
    "scenario": "A pilot climbing away from trees pulls the stick back too far. The wing exceeds critical angle α_{crit} (~16°), flow separates, lift plummets, and the plane stalls.",
    "intuition": "Adverse pressure gradient forces the sluggish boundary layer to detach from the upper surface. Beyond α_{crit}, lift abruptly drops and drag spikes exponentially.",
    "notation": [
      {
        "sym": "α_{crit}",
        "name": "Critical Stall Angle",
        "meaning": "Angle where peak C_{L,max} occurs"
      },
      {
        "sym": "v_{stall}",
        "name": "Stall Speed",
        "meaning": "Minimum speed: v_s = √((2W)/(ρ S C_{L,max}))"
      }
    ],
    "formulas": [
      {
        "label": "Stall Speed Equation",
        "math": "v_{stall} = \\sqrt{\\frac{2 · W}{\\rho · S · C_{L,max}}}",
        "desc": "Higher weight or high altitude increases stall speed"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_aoa",
        "label": "AoA α (°)",
        "min": 0,
        "max": 24,
        "step": 0.5,
        "val": 17,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "a9-p1",
        "title": "Problem 1: Drone Stall Speed",
        "statement": "A 150 kg drone (W = 1,471.5 N) has S = 2.5 m² and C_{L,max} = 1.40 at sea level (ρ = 1.225). What is stall speed?",
        "options": [
          {
            "id": "a",
            "label": "A) 26.2 m/s (94.3 km/h)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 14.5 m/s",
            "correct": false
          }
        ],
        "solution": [
          "v_stall = √[ (2 · 1,471.5) / (1.225 · 2.5 · 1.40) ] = √(2,943 / 4.2875) = 26.20 m/s."
        ]
      }
    ]
  },
  {
    "id": "aero-10",
    "trackId": "aero",
    "trackTitle": "Aerodynamics & Flight Dynamics",
    "trackIcon": "✈️",
    "title": "10. Glide Ratio, (L/D)_max & Power Required Curve",
    "topic": "Aircraft Performance",
    "summary": "Finding best glide speed where parasite drag equals induced drag.",
    "scenario": "An aircraft suffers engine failure at 3,000m. How far can it glide? Distance = Altitude × (L/D). If L/D = 15, it glides 45 km to safety!",
    "intuition": "Peak L/D occurs at the exact airspeed where Parasitic Drag equals Induced Drag (D_0 = D_i). Flying faster increases parasitic drag; flying slower increases induced drag.",
    "notation": [
      {
        "sym": "L/D",
        "name": "Lift-to-Drag Ratio",
        "meaning": "Aerodynamic efficiency ratio"
      },
      {
        "sym": "v_{bg}",
        "name": "Best Glide Speed",
        "meaning": "Speed of minimum drag"
      }
    ],
    "formulas": [
      {
        "label": "Max L/D Ratio",
        "math": "(L/D)_{max} = \\frac{1}{2}\\sqrt{\\frac{\\pi · e · AR}{C_{D,0}}}",
        "desc": "Maximum aerodynamic efficiency"
      }
    ],
    "simType": "airfoil_tunnel",
    "controls": [
      {
        "id": "aero_speed",
        "label": "Airspeed v",
        "min": 15,
        "max": 70,
        "step": 2,
        "val": 35,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "a10-p1",
        "title": "Problem 1: Max Gliding Range",
        "statement": "A glider at 2,000m altitude has (L/D)_max = 25. What is its maximum glide range?",
        "options": [
          {
            "id": "a",
            "label": "A) 50.0 km (2,000m · 25)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 25.0 km",
            "correct": false
          }
        ],
        "solution": [
          "Distance = Altitude · (L/D) = 2,000 m · 25 = 50,000 m = 50.0 km."
        ]
      }
    ]
  },
  {
    "id": "fluids-01",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "1. Hydrostatics & Pressure Head (P = ρgh)",
    "topic": "Hydrostatics",
    "summary": "Pressure increases linearly with liquid depth.",
    "scenario": "Divers and submarine hulls experience 1 extra atmosphere of pressure every 10 meters of depth.",
    "intuition": "Liquid molecules are pulled down by gravity, squeezing the layers below. Pressure head h = P/(ρg) represents hydrostatic fluid column height.",
    "notation": [
      {
        "sym": "P",
        "name": "Hydrostatic Pressure",
        "meaning": "P = ρ · g · h (Pa)"
      },
      {
        "sym": "h",
        "name": "Pressure Head",
        "meaning": "Liquid height equivalent (m)"
      }
    ],
    "formulas": [
      {
        "label": "Hydrostatic Pressure Law",
        "math": "P = P_0 + \\rho · g · h",
        "desc": "Linear increase with depth"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_elevation",
        "label": "Water Depth (m)",
        "min": 1,
        "max": 100,
        "step": 5,
        "val": 25,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "f1-p1",
        "title": "Problem 1: Pressure at 25m Depth",
        "statement": "At 25m depth in water (ρ = 1000 kg/m³, g = 9.81), what is gauge pressure?",
        "options": [
          {
            "id": "a",
            "label": "A) 245.25 kPa (2.45 bar)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 25.0 kPa",
            "correct": false
          }
        ],
        "solution": [
          "P = ρgh = 1000 · 9.81 · 25 = 245,250 Pa = 245.25 kPa."
        ]
      }
    ]
  },
  {
    "id": "fluids-02",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "2. U-Tube Manometers & Differential Pressure",
    "topic": "Pressure Measurement",
    "summary": "Using liquid columns to measure tiny differential pressure drops.",
    "scenario": "HVAC filters use inclined liquid manometers to detect clogged dust filters across cleanrooms.",
    "intuition": "Differential pressure ΔP balances against liquid column displacement Δh: ΔP = (ρ_m - ρ) g Δh.",
    "notation": [
      {
        "sym": "Δh",
        "name": "Column Deflection",
        "meaning": "Liquid height difference in U-tube (m)"
      }
    ],
    "formulas": [
      {
        "label": "Manometer Equation",
        "math": "\\Delta P = \\rho_m · g · \\Delta h",
        "desc": "Pressure drop from column height"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_elevation",
        "label": "Manometer Height Δh (mm)",
        "min": 10,
        "max": 200,
        "step": 5,
        "val": 50,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "f2-p1",
        "title": "Problem 1: Mercury Manometer Reading",
        "statement": "A mercury manometer (ρ = 13,600 kg/m³) deflects by Δh = 50 mm. What is ΔP?",
        "options": [
          {
            "id": "a",
            "label": "A) 6.67 kPa",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 1.36 kPa",
            "correct": false
          }
        ],
        "solution": [
          "ΔP = 13600 · 9.81 · 0.050 = 6,670.8 Pa = 6.67 kPa."
        ]
      }
    ]
  },
  {
    "id": "fluids-03",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "3. Continuity Equation & Venturi Effect (Q = A·v)",
    "topic": "Mass Conservation",
    "summary": "Fluid accelerates when pipe cross-section narrows.",
    "scenario": "A paint spray gun or carburetor uses a constricted throat to generate suction vacuum.",
    "intuition": "Because liquids are incompressible, volume flow rate Q = A · v is constant everywhere in a closed pipe. Halving pipe diameter quadruples flow velocity (v ∝ 1/d²).",
    "notation": [
      {
        "sym": "Q",
        "name": "Flow Rate",
        "meaning": "Volume per second (m³/s)"
      },
      {
        "sym": "A",
        "name": "Cross-Section Area",
        "meaning": "π · d² / 4 (m²)"
      }
    ],
    "formulas": [
      {
        "label": "Continuity Equation",
        "math": "Q = A_1 · v_1 = A_2 · v_2",
        "desc": "Mass conservation in pipes"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_diameter",
        "label": "Pipe Diameter D (m)",
        "min": 0.05,
        "max": 0.4,
        "step": 0.01,
        "val": 0.15,
        "unit": "m"
      },
      {
        "id": "fluid_flow",
        "label": "Flow Q (L/s)",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": "L/s"
      }
    ],
    "problems": [
      {
        "id": "f3-p1",
        "title": "Problem 1: Velocity in a Nozzle Neck",
        "statement": "Water flows at 2.0 m/s in a 100mm pipe. It narrows to 50mm. What is the throat velocity?",
        "options": [
          {
            "id": "a",
            "label": "A) 8.0 m/s (4× faster due to diameter squared!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 4.0 m/s",
            "correct": false
          }
        ],
        "solution": [
          "v2 = v1 · (d1/d2)² = 2.0 · (100/50)² = 2.0 · 4 = 8.0 m/s."
        ]
      }
    ]
  },
  {
    "id": "fluids-04",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "4. Bernoulli's Principle: Conservation of Fluid Energy",
    "topic": "Energy Conservation",
    "summary": "Pressure drops where fluid velocity increases along a streamline.",
    "scenario": "High storm winds tearing roofs off houses because fast wind creates a low-pressure suction zone above the roof.",
    "intuition": "Along a frictionless streamline, total mechanical energy is constant: P/ρg + v²/2g + z = constant (Pressure Head + Velocity Head + Elevation Head).",
    "notation": [
      {
        "sym": "v²/2g",
        "name": "Velocity Head",
        "meaning": "Kinetic energy expressed as fluid height (m)"
      }
    ],
    "formulas": [
      {
        "label": "Bernoulli Equation",
        "math": "\\frac{P_1}{\\rho g} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{v_2^2}{2g} + z_2",
        "desc": "Constant total head"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_diameter",
        "label": "Diameter (m)",
        "min": 0.05,
        "max": 0.3,
        "step": 0.01,
        "val": 0.1,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "f4-p1",
        "title": "Problem 1: Venturi Pressure Drop",
        "statement": "In horizontal pipe flow, water velocity increases from 2.0 m/s to 6.0 m/s. What is static pressure drop ΔP?",
        "options": [
          {
            "id": "a",
            "label": "A) 16.0 kPa drop",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 32.0 kPa",
            "correct": false
          }
        ],
        "solution": [
          "ΔP = 0.5 · ρ · (v2² - v1²) = 0.5 · 1000 · (36 - 4) = 16,000 Pa = 16.0 kPa."
        ]
      }
    ]
  },
  {
    "id": "fluids-05",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "5. Dynamic vs Kinematic Viscosity (μ and ν)",
    "topic": "Viscous Shear",
    "summary": "Why honey resists flowing compared to water, and kinematic viscosity ν = μ/ρ.",
    "scenario": "Automotive engine motor oils graded by viscosity (e.g. 0W-20 vs 20W-50) across operating temperatures.",
    "intuition": "Dynamic viscosity μ measures internal fluid shear resistance (Pa·s). Kinematic viscosity ν = μ/ρ normalizes by fluid density (m²/s or centistokes).",
    "notation": [
      {
        "sym": "μ",
        "name": "Dynamic Viscosity",
        "meaning": "Shear stress / velocity gradient (Pa·s)"
      },
      {
        "sym": "ν",
        "name": "Kinematic Viscosity",
        "meaning": "ν = μ / ρ (m²/s)"
      }
    ],
    "formulas": [
      {
        "label": "Kinematic Viscosity Relation",
        "math": "\\nu = \\frac{\\mu}{\\rho}",
        "desc": "Diffusion rate of fluid momentum"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_diameter",
        "label": "Diameter (m)",
        "min": 0.05,
        "max": 0.3,
        "step": 0.01,
        "val": 0.12,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "f5-p1",
        "title": "Problem 1: Water Kinematic Viscosity",
        "statement": "Water has μ = 1.0 × 10⁻³ Pa·s and ρ = 1,000 kg/m³. What is kinematic viscosity ν?",
        "options": [
          {
            "id": "a",
            "label": "A) 1.0 × 10⁻⁶ m²/s (1.0 cSt)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 1.0 m²/s",
            "correct": false
          }
        ],
        "solution": [
          "ν = 1.0e-3 / 1000 = 1.0e-6 m²/s."
        ]
      }
    ]
  },
  {
    "id": "fluids-06",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "6. Laminar vs Turbulent Pipe Flow (Reynolds Number)",
    "topic": "Flow Regimes",
    "summary": "Smooth parallel streamlines (Re < 2300) vs chaotic turbulent mixing (Re > 4000).",
    "scenario": "Quiet blood flow in healthy smooth arteries vs noisy turbulent murmurs through constricted valves.",
    "intuition": "Reynolds number Re = v D / ν balances inertial momentum against viscous damping. Above Re ≈ 2,300, laminar flow destabilizes into turbulent eddies, multiplying wall friction.",
    "notation": [
      {
        "sym": "Re",
        "name": "Reynolds Number",
        "meaning": "Re = v D / ν (dimensionless)"
      }
    ],
    "formulas": [
      {
        "label": "Pipe Reynolds Number",
        "math": "Re = \\frac{v · D}{\\nu} = \\frac{\\rho · v · D}{\\mu}",
        "desc": "Critical transition at Re ≈ 2,300"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_flow",
        "label": "Flow Rate Q (L/s)",
        "min": 5,
        "max": 80,
        "step": 5,
        "val": 30,
        "unit": "L/s"
      }
    ],
    "problems": [
      {
        "id": "f6-p1",
        "title": "Problem 1: Classifying Flow Regime",
        "statement": "Water flows at 1.5 m/s in a 50mm pipe (ν = 1.0e-6 m²/s). What is the flow regime?",
        "options": [
          {
            "id": "a",
            "label": "A) Re = 75,000 (Fully turbulent!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Re = 1,500 (Laminar)",
            "correct": false
          }
        ],
        "solution": [
          "Re = 1.5 · 0.050 / 1.0e-6 = 75,000. Re > 4000, so flow is highly turbulent."
        ]
      }
    ]
  },
  {
    "id": "fluids-07",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "7. Darcy-Weisbach Equation & Moody Friction Factor",
    "topic": "Friction Head Loss",
    "summary": "Calculating friction loss along straight pipe runs.",
    "scenario": "Why long-distance oil pipelines require booster pumping stations every 80 km to restore lost pressure.",
    "intuition": "Friction head loss h_f = f (L/D) (v²/2g). The Darcy friction factor f depends on Reynolds number and pipe roughness ratio ε/D, determined from the Moody diagram.",
    "notation": [
      {
        "sym": "h_f",
        "name": "Friction Head Loss",
        "meaning": "Energy lost to wall shear in meters (m)"
      },
      {
        "sym": "f",
        "name": "Darcy Friction Factor",
        "meaning": "Dimensionless resistance coefficient"
      }
    ],
    "formulas": [
      {
        "label": "Darcy-Weisbach Equation",
        "math": "h_f = f · \\frac{L}{D} · \\frac{v^2}{2g}",
        "desc": "Head loss scales with length and v²"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_length",
        "label": "Pipe Length L (m)",
        "min": 50,
        "max": 500,
        "step": 25,
        "val": 150,
        "unit": "m"
      },
      {
        "id": "fluid_diameter",
        "label": "Diameter D (m)",
        "min": 0.05,
        "max": 0.3,
        "step": 0.01,
        "val": 0.12,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "f7-p1",
        "title": "Problem 1: Friction Loss in 100m Pipe",
        "statement": "In 100m of 100mm pipe (f = 0.02) at v = 2.0 m/s, what is friction head loss h_f?",
        "options": [
          {
            "id": "a",
            "label": "A) h_f = 4.08 meters of head",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 40.8 meters",
            "correct": false
          }
        ],
        "solution": [
          "h_f = 0.02 · (100 / 0.10) · (4.0 / 19.62) = 0.02 · 1000 · 0.2039 = 4.077 m."
        ]
      }
    ]
  },
  {
    "id": "fluids-08",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "8. Minor Losses: Valves, Tees & Bends (K Factors)",
    "topic": "Piping Components",
    "summary": "Fittings and valves often produce more resistance than the pipe itself.",
    "scenario": "A single partially closed globe valve can create as much friction head loss as 50 meters of straight pipe.",
    "intuition": "Every elbow, tee, check valve, and reducer causes flow separation. Minor loss h_m = K (v²/2g), where K is the component loss coefficient.",
    "notation": [
      {
        "sym": "K",
        "name": "Minor Loss Coefficient",
        "meaning": "Fitting loss factor (dimensionless)"
      }
    ],
    "formulas": [
      {
        "label": "Minor Head Loss Equation",
        "math": "h_m = K · \\frac{v^2}{2g}",
        "desc": "Component resistance loss"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_flow",
        "label": "Flow Q (L/s)",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 40,
        "unit": "L/s"
      }
    ],
    "problems": [
      {
        "id": "f8-p1",
        "title": "Problem 1: Valve Head Loss",
        "statement": "A valve with K = 5.0 flows water at v = 3.0 m/s. What is head loss across the valve?",
        "options": [
          {
            "id": "a",
            "label": "A) h_m = 2.29 meters",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 10.5 meters",
            "correct": false
          }
        ],
        "solution": [
          "h_m = 5.0 · (9.0 / 19.62) = 5.0 · 0.4587 = 2.293 m."
        ]
      }
    ]
  },
  {
    "id": "fluids-09",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "9. Hydraulic Grade Line (HGL) & Siphon Limits",
    "topic": "Hydraulic Profiling",
    "summary": "Why siphons break if the pipe crest exceeds 10 meters above water level.",
    "scenario": "Municipal water distribution aqueducts keeping HGL above pipe crowns to prevent negative pressure collapse.",
    "intuition": "The Hydraulic Grade Line represents piezometric head P/ρg + z. If the physical pipe rises above the HGL, static pressure drops below atmospheric. At ~10.3m vacuum, water boils into vapor, breaking the siphon.",
    "notation": [
      {
        "sym": "HGL",
        "name": "Hydraulic Grade Line",
        "meaning": "P/ρg + z (m)"
      }
    ],
    "formulas": [
      {
        "label": "Max Siphon Height",
        "math": "h_{max} \\approx \\frac{P_{atm}}{\\rho g} \\approx 10.33 \\text{ m}",
        "desc": "Theoretical barometric limit"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_elevation",
        "label": "Static Lift (m)",
        "min": 2,
        "max": 30,
        "step": 2,
        "val": 15,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "f9-p1",
        "title": "Problem 1: Can a Siphon Lift Over a 12m Hill?",
        "statement": "Can an unpowered water siphon lift water over a 12-meter hill at sea level?",
        "options": [
          {
            "id": "a",
            "label": "A) No, atmospheric pressure only supports ~10.3m of water head (cavitation occurs)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Yes, siphons have no limit",
            "correct": false
          }
        ],
        "solution": [
          "Maximum vacuum head = Patm / (ρg) = 101,325 / (1000 · 9.81) = 10.33m. Vapor lock halts flow."
        ]
      }
    ]
  },
  {
    "id": "fluids-10",
    "trackId": "fluids",
    "trackTitle": "Fluid Mechanics & Hydraulics",
    "trackIcon": "💧",
    "title": "10. Pump System Curve, Operating Point & Cavitation (NPSH)",
    "topic": "Pumping Machinery",
    "summary": "Where the pump performance curve intersects the piping system resistance curve.",
    "scenario": "An undersized suction pipe causes cavitation bubbles that implode and destroy stainless steel impellers.",
    "intuition": "A centrifugal pump produces a characteristic head curve H_p(Q). The piping system requires H_sys = Δz + K_sys Q². The system operates at the exact intersection. Net Positive Suction Head (NPSH) must exceed vapor pressure to prevent cavitation.",
    "notation": [
      {
        "sym": "NPSH",
        "name": "Net Positive Suction Head",
        "meaning": "Suction margin above vapor pressure (m)"
      }
    ],
    "formulas": [
      {
        "label": "System Head Equation",
        "math": "H_{sys} = \\Delta z + K_{sys} · Q^2",
        "desc": "Static elevation plus parabolic friction"
      }
    ],
    "simType": "pipe_hydraulics",
    "controls": [
      {
        "id": "fluid_flow",
        "label": "Flow Q (L/s)",
        "min": 10,
        "max": 120,
        "step": 5,
        "val": 60,
        "unit": "L/s"
      },
      {
        "id": "fluid_elevation",
        "label": "Elevation Lift Δz",
        "min": 5,
        "max": 40,
        "step": 5,
        "val": 20,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "f10-p1",
        "title": "Problem 1: System Curve Equilibrium",
        "statement": "If a pump generates 30m head at 20 L/s and system requires 25m, what happens?",
        "options": [
          {
            "id": "a",
            "label": "A) Flow will increase until system resistance rises to match pump head exactly",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Flow stops",
            "correct": false
          }
        ],
        "solution": [
          "The operating point naturally settles where pump head equals system head."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-01",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "1. Voltage, Current & Electrical Power (V=IR, P=VI)",
    "topic": "Basic Circuit Laws",
    "summary": "The hydraulic pressure and flow analogy for electric potential and charge movement.",
    "scenario": "A thin wire smokes and melts when carrying 10 Amps to a vehicle headlight because power loss P = I²R turns into destructive heat.",
    "intuition": "Voltage is electric potential difference (Joules per Coulomb). Current is charge flow rate (Coulombs per second). Resistance opposes charge flow. Power dissipated as heat is P = V · I = I² · R.",
    "notation": [
      {
        "sym": "V",
        "name": "Voltage",
        "meaning": "Electric potential difference (Volts, V)"
      },
      {
        "sym": "I",
        "name": "Current",
        "meaning": "Charge flow rate (Amperes, A)"
      },
      {
        "sym": "R",
        "name": "Resistance",
        "meaning": "Opposition to current (Ohms, Ω)"
      }
    ],
    "formulas": [
      {
        "label": "Ohm's Law",
        "math": "V = I · R",
        "desc": "Linear relation in ohmic conductors"
      },
      {
        "label": "Joule's Heating Law",
        "math": "P = V · I = I^2 · R",
        "desc": "Electrical power dissipated as thermal heat"
      }
    ],
    "simType": "rc_circuit",
    "controls": [
      {
        "id": "rc_resistance",
        "label": "Resistance R",
        "min": 1,
        "max": 100,
        "step": 1,
        "val": 24,
        "unit": "Ω"
      },
      {
        "id": "rc_vsupply",
        "label": "Voltage V",
        "min": 1,
        "max": 24,
        "step": 1,
        "val": 12,
        "unit": "V"
      }
    ],
    "problems": [
      {
        "id": "dc1-p1",
        "title": "Problem 1: Headlight Power",
        "statement": "A 12V automotive bulb draws 5.0 Amps. What is its resistance and power?",
        "options": [
          {
            "id": "a",
            "label": "A) R = 2.4 Ω; Power = 60 Watts",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) R = 60 Ω; Power = 2.4 Watts",
            "correct": false
          }
        ],
        "solution": [
          "R = V / I = 12 / 5 = 2.4 Ω; P = V · I = 12 · 5 = 60 W."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-02",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "2. Series & Parallel Resistors & Power Ratings",
    "topic": "Resistor Networks",
    "summary": "Combining resistors and choosing 1/4W vs 5W package sizes to prevent burnouts.",
    "scenario": "Using parallel resistors to split high current and avoid exceeding the thermal wattage rating of tiny SMD surface-mount resistors.",
    "intuition": "In series, currents are identical and resistances sum directly: R_eq = R1 + R2. In parallel, voltages are identical and conductances sum: 1/R_eq = 1/R1 + 1/R2.",
    "notation": [
      {
        "sym": "R_{eq}",
        "name": "Equivalent Resistance",
        "meaning": "Combined circuit resistance (Ω)"
      }
    ],
    "formulas": [
      {
        "label": "Parallel Resistor Formula",
        "math": "\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2}",
        "desc": "Equivalent resistance is always smaller than the smallest branch"
      }
    ],
    "simType": "rc_circuit",
    "controls": [
      {
        "id": "rc_resistance",
        "label": "Branch R",
        "min": 10,
        "max": 500,
        "step": 10,
        "val": 100,
        "unit": "Ω"
      }
    ],
    "problems": [
      {
        "id": "dc2-p1",
        "title": "Problem 1: Parallel Power Dissipation",
        "statement": "Two 100 Ω resistors in parallel are connected across 10V. What is total power dissipated?",
        "options": [
          {
            "id": "a",
            "label": "A) 2.0 Watts (1.0 W in each resistor)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 0.5 Watts",
            "correct": false
          }
        ],
        "solution": [
          "R_eq = 100 / 2 = 50 Ω. P_tot = V² / R_eq = 100 / 50 = 2.0 W."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-03",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "3. Capacitors: Electrostatic Energy Storage (Q = CV)",
    "topic": "Energy Storage",
    "summary": "How capacitors store electrons on dielectric-separated metal plates.",
    "scenario": "Camera xenon flash tubes charging a 330V capacitor to release 50 Joules of light in 1 millisecond.",
    "intuition": "A capacitor stores electric charge Q in an electrostatic field between conductors: Q = C · V. The stored potential energy is E = 1/2 C V².",
    "notation": [
      {
        "sym": "C",
        "name": "Capacitance",
        "meaning": "Charge storage capacity (Farads, F)"
      },
      {
        "sym": "Q",
        "name": "Electric Charge",
        "meaning": "Coulombs (C)"
      }
    ],
    "formulas": [
      {
        "label": "Capacitor Energy",
        "math": "E = \\frac{1}{2} · C · V^2",
        "desc": "Stored electrostatic energy in Joules"
      }
    ],
    "simType": "rc_circuit",
    "controls": [
      {
        "id": "rc_capacitance",
        "label": "Capacitance C",
        "min": 10,
        "max": 1000,
        "step": 50,
        "val": 470,
        "unit": "µF"
      }
    ],
    "problems": [
      {
        "id": "dc3-p1",
        "title": "Problem 1: Energy in a Flash Capacitor",
        "statement": "How much energy is stored in a 470 µF capacitor charged to 24V?",
        "options": [
          {
            "id": "a",
            "label": "A) 0.135 Joules",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 1.50 Joules",
            "correct": false
          }
        ],
        "solution": [
          "E = 0.5 · (470e-6) · (24)² = 0.5 · 470e-6 · 576 = 0.1354 J."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-04",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "4. RC Time Constant (τ = RC) & Transient Curves",
    "topic": "Transient Circuits",
    "summary": "The 63.2% rule of exponential charging curves in timing circuits.",
    "scenario": "Microcontroller hardware reset pins using a 10k resistor and 1µF capacitor to hold the chip in reset during supply power-up.",
    "intuition": "When charging through a resistor, capacitor voltage follows V(t) = V_0(1 - e^{-t/τ}). At t = 1τ, voltage reaches 63.2%. At t = 5τ, it reaches 99.3% (fully charged).",
    "notation": [
      {
        "sym": "τ",
        "name": "Tau (Time Constant)",
        "meaning": "τ = R · C in seconds (s)"
      }
    ],
    "formulas": [
      {
        "label": "Charging Equation",
        "math": "V(t) = V_0 · (1 - e^{-t / \\tau})",
        "desc": "Exponential transient response"
      }
    ],
    "simType": "rc_circuit",
    "controls": [
      {
        "id": "rc_resistance",
        "label": "Resistor R",
        "min": 1000,
        "max": 50000,
        "step": 1000,
        "val": 10000,
        "unit": "Ω"
      },
      {
        "id": "rc_capacitance",
        "label": "Capacitor C",
        "min": 1,
        "max": 100,
        "step": 5,
        "val": 100,
        "unit": "µF"
      }
    ],
    "problems": [
      {
        "id": "dc4-p1",
        "title": "Problem 1: Calculating RC Charge Time",
        "statement": "With R = 10 kΩ and C = 100 µF, what is τ, and when is it 99% charged?",
        "options": [
          {
            "id": "a",
            "label": "A) τ = 1.0 second; 99% charged at 5τ = 5.0 seconds",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) τ = 10 seconds",
            "correct": false
          }
        ],
        "solution": [
          "τ = 10,000 · 100e-6 = 1.0 s. Full charge occurs at 5τ = 5.0 s."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-05",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "5. Power Rail Decoupling & Transients (I = C·dv/dt)",
    "topic": "Noise Suppression",
    "summary": "Why every digital IC requires a 0.1 µF ceramic capacitor right at its VCC pins.",
    "scenario": "Microcontrollers crashing or rebooting spontaneously when adjacent inductive loads switch.",
    "intuition": "When logic gates switch states in nanoseconds, rapid current spikes (di/dt) create inductive voltage drops V = L (di/dt) across PCB traces. A local ceramic bypass cap provides instant charge locally, clamping rail bounce.",
    "notation": [
      {
        "sym": "di/dt",
        "name": "Current Slew Rate",
        "meaning": "Rate of current change in Amps/second"
      }
    ],
    "formulas": [
      {
        "label": "Inductive Rail Bounce",
        "math": "V_{spike} = L · \\frac{di}{dt}",
        "desc": "Voltage glitch across trace parasitic inductance"
      }
    ],
    "simType": "rc_circuit",
    "controls": [
      {
        "id": "rc_capacitance",
        "label": "Bypass Cap C",
        "min": 0.01,
        "max": 1.0,
        "step": 0.01,
        "val": 0.1,
        "unit": "µF"
      }
    ],
    "problems": [
      {
        "id": "dc5-p1",
        "title": "Problem 1: Inductive Spike Suppression",
        "statement": "An IC switches 200 mA in 5 nanoseconds across 10 nH trace inductance. What voltage spike occurs without a capacitor?",
        "options": [
          {
            "id": "a",
            "label": "A) 0.40 Volts spike (V = L · di/dt)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 0.001 Volts",
            "correct": false
          }
        ],
        "solution": [
          "V = 10e-9 · (0.200 / 5e-9) = 0.40 V. A bypass capacitor eliminates this glitch!"
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-06",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "6. Kirchhoff's Current Law (KCL) & Nodal Analysis",
    "topic": "Circuit Conservation",
    "summary": "Total current entering a junction equals total current leaving.",
    "scenario": "Analyzing multi-branch battery management systems (BMS) with solar and grid charging inputs.",
    "intuition": "Conservation of electric charge dictates that charge cannot accumulate at an infinitesimal point node. Therefore, the algebraic sum of all currents at any circuit node must equal zero: Σ I = 0.",
    "notation": [
      {
        "sym": "Σ I",
        "name": "Sum of Currents",
        "meaning": "Net algebraic current entering/exiting node"
      }
    ],
    "formulas": [
      {
        "label": "Kirchhoff's Current Law",
        "math": "\\sum I_{in} = \\sum I_{out}",
        "desc": "Charge conservation at junctions"
      }
    ],
    "simType": "wheatstone_bridge",
    "controls": [
      {
        "id": "wb_r1",
        "label": "Branch R1",
        "min": 50,
        "max": 500,
        "step": 10,
        "val": 200,
        "unit": "Ω"
      }
    ],
    "problems": [
      {
        "id": "dc6-p1",
        "title": "Problem 1: Junction Balance",
        "statement": "Currents I1 = +3A and I2 = +5A enter a node. Branch 3 draws 2A out. What is I4?",
        "options": [
          {
            "id": "a",
            "label": "A) I4 = 6A leaving the node",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) I4 = 10A entering",
            "correct": false
          }
        ],
        "solution": [
          "3 + 5 = 2 + I4 => I4 = 6 A leaving the node."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-07",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "7. Kirchhoff's Voltage Law (KVL) & Mesh Loops",
    "topic": "Loop Potential",
    "summary": "The sum of voltages around any closed circuit loop equals zero.",
    "scenario": "Calculating series LED current limiting resistors and transistor bias networks.",
    "intuition": "Conservation of energy dictates that hiking in a complete loop back to your starting point results in zero net change in gravitational potential. Similarly, traversing any closed circuit loop gives Σ V = 0.",
    "notation": [
      {
        "sym": "Σ V",
        "name": "Sum of Voltages",
        "meaning": "Net voltage around closed loop"
      }
    ],
    "formulas": [
      {
        "label": "Kirchhoff's Voltage Law",
        "math": "\\sum_{loop} V_k = 0",
        "desc": "Energy conservation in closed loops"
      }
    ],
    "simType": "wheatstone_bridge",
    "controls": [
      {
        "id": "wb_vs",
        "label": "Loop Supply V_s",
        "min": 5,
        "max": 24,
        "step": 1,
        "val": 12,
        "unit": "V"
      }
    ],
    "problems": [
      {
        "id": "dc7-p1",
        "title": "Problem 1: Series LED Resistor Sizing",
        "statement": "A 12V supply powers a 2.0V red LED at 20 mA. What series resistor R is required?",
        "options": [
          {
            "id": "a",
            "label": "A) 500 Ω (drops 10V at 20 mA)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 600 Ω",
            "correct": false
          }
        ],
        "solution": [
          "KVL: 12V - 2.0V - V_R = 0 => V_R = 10V. R = 10 / 0.020 = 500 Ω."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-08",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "8. The Wheatstone Bridge: Reading Sensor Microstrains",
    "topic": "Differential Bridges",
    "summary": "Balancing voltages to measure milliohm resistance changes in load cells.",
    "scenario": "Digital weighing scales and tire pressure sensors measuring micro-strain bending in metal beams.",
    "intuition": "A Wheatstone bridge converts tiny fractional changes in resistance ΔR into a clean differential voltage V_out = V_s (ΔR / 4R), cancelling common-mode baseline offsets.",
    "notation": [
      {
        "sym": "ΔR",
        "name": "Strain Resistance Change",
        "meaning": "Fractional sensor change (Ω)"
      }
    ],
    "formulas": [
      {
        "label": "Bridge Differential Voltage",
        "math": "V_{out} \\approx V_s · \\frac{\\Delta R}{4R}",
        "desc": "Linear sensitivity relation for small strains"
      }
    ],
    "simType": "wheatstone_bridge",
    "controls": [
      {
        "id": "wb_strain",
        "label": "Gauge ΔR (Ω)",
        "min": -2,
        "max": 2,
        "step": 0.1,
        "val": 0.7,
        "unit": "Ω"
      }
    ],
    "problems": [
      {
        "id": "dc8-p1",
        "title": "Problem 1: Bridge Output Voltage",
        "statement": "In a 350 Ω bridge with 10V supply, one gauge increases by 0.70 Ω. What is V_out?",
        "options": [
          {
            "id": "a",
            "label": "A) 5.0 mV (V_s · ΔR / 4R)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 50 mV",
            "correct": false
          }
        ],
        "solution": [
          "V_out ≈ 10 · (0.70 / (4 · 350)) = 10 · (0.70 / 1400) = 0.005 V = 5.0 mV."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-09",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "9. Diodes, Rectification & Flyback Protection",
    "topic": "Semiconductor Basics",
    "summary": "One-way valves for electric current and clamping inductive kickback spikes.",
    "scenario": "Relay driver transistors blowing up unless protected by a reverse-biased flyback diode across the coil.",
    "intuition": "A PN junction diode conducts when forward biased (V > 0.7V for silicon) and blocks reverse current. When an inductor is switched off, a flyback diode provides a recirculation path for current, clamping inductive kickback.",
    "notation": [
      {
        "sym": "V_f",
        "name": "Forward Voltage Drop",
        "meaning": "~0.7V for silicon, ~0.3V for Schottky"
      }
    ],
    "formulas": [
      {
        "label": "Diode Shockley Equation",
        "math": "I = I_s · (e^{\\frac{V}{n V_T}} - 1)",
        "desc": "Exponential current conduction"
      }
    ],
    "simType": "mosfet_opamp",
    "controls": [
      {
        "id": "mos_vgs",
        "label": "Bias Voltage",
        "min": 0,
        "max": 5,
        "step": 0.1,
        "val": 3.3,
        "unit": "V"
      }
    ],
    "problems": [
      {
        "id": "dc9-p1",
        "title": "Problem 1: Flyback Diode Function",
        "statement": "When an electromagnetic solenoid is suddenly switched off, what does the flyback diode do?",
        "options": [
          {
            "id": "a",
            "label": "A) Recirculates current through coil, clamping reverse voltage to ~0.7V",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Cuts off battery power",
            "correct": false
          }
        ],
        "solution": [
          "It clamps the collapsing magnetic field's high-voltage spike, saving the driver transistor."
        ]
      }
    ]
  },
  {
    "id": "electronics_dc-10",
    "trackId": "electronics_dc",
    "trackTitle": "DC Electronics & Hardware Design",
    "trackIcon": "⚡",
    "title": "10. Power MOSFETs as High-Efficiency Switches",
    "topic": "Power Transistors",
    "summary": "Switching 20A loads with 3.3V GPIOs with milliohm R_DS(on).",
    "scenario": "Controlling electric scooter brushless motors with 98% efficiency without heat sinks.",
    "intuition": "A MOSFET is a voltage-controlled switch. When gate voltage V_GS exceeds threshold, an inversion channel forms with resistance of only milliohms (R_DS(on)). Conduction power loss is P = I_D² · R_DS(on).",
    "notation": [
      {
        "sym": "R_{DS(on)}",
        "name": "On-Resistance",
        "meaning": "Drain-source channel resistance (mΩ)"
      },
      {
        "sym": "V_{GS}",
        "name": "Gate-Source Voltage",
        "meaning": "Control drive voltage (V)"
      }
    ],
    "formulas": [
      {
        "label": "MOSFET Conduction Power Loss",
        "math": "P_{loss} = I_D^2 · R_{DS(on)}",
        "desc": "Thermal heat dissipation"
      }
    ],
    "simType": "mosfet_opamp",
    "controls": [
      {
        "id": "mos_load_i",
        "label": "Load Current I_D (A)",
        "min": 1,
        "max": 30,
        "step": 1,
        "val": 15,
        "unit": "A"
      },
      {
        "id": "mos_rds",
        "label": "R_DS(on) (mΩ)",
        "min": 2,
        "max": 50,
        "step": 1,
        "val": 10,
        "unit": "mΩ"
      }
    ],
    "problems": [
      {
        "id": "dc10-p1",
        "title": "Problem 1: MOSFET Power Loss",
        "statement": "A MOSFET with R_DS(on) = 10 mΩ switches 15 Amps. What is its heat dissipation?",
        "options": [
          {
            "id": "a",
            "label": "A) 2.25 Watts (P = I² R)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 150 Watts",
            "correct": false
          }
        ],
        "solution": [
          "P = (15)² · 0.010 = 225 · 0.010 = 2.25 W."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-01",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "1. AC Sine Waves & RMS Voltage (V_rms = V_p / √2)",
    "topic": "AC Fundamentals",
    "summary": "Why household 120V/230V AC wall outlets actually peak at 170V/325V.",
    "scenario": "Heating elements, light bulbs, and fuses respond to RMS effective heating power, not peak voltage.",
    "intuition": "An AC sinusoidal voltage alternates polarity. Root-Mean-Square (RMS) voltage represents the equivalent DC voltage that delivers identical heating power to a resistive load: V_rms = V_peak / √2.",
    "notation": [
      {
        "sym": "V_{rms}",
        "name": "RMS Voltage",
        "meaning": "Effective DC-equivalent heating voltage"
      },
      {
        "sym": "V_{peak}",
        "name": "Peak Amplitude",
        "meaning": "Maximum voltage crest"
      }
    ],
    "formulas": [
      {
        "label": "RMS Voltage Relation",
        "math": "V_{rms} = \\frac{V_{peak}}{\\sqrt{2}} \\approx 0.7071 · V_{peak}",
        "desc": "For pure sinusoidal AC waves"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_freq",
        "label": "Frequency f (Hz)",
        "min": 50,
        "max": 1000,
        "step": 50,
        "val": 220,
        "unit": "Hz"
      }
    ],
    "problems": [
      {
        "id": "ac1-p1",
        "title": "Problem 1: Calculating Peak AC Voltage",
        "statement": "A 120V AC wall outlet has what peak voltage V_peak?",
        "options": [
          {
            "id": "a",
            "label": "A) 169.7 Volts (120 · √2)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 120 Volts",
            "correct": false
          }
        ],
        "solution": [
          "V_peak = 120 · 1.4142 = 169.7 V."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-02",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "2. The Imaginary Unit in Engineering: Why j = √-1",
    "topic": "Complex Numbers",
    "summary": "Using j instead of i to prevent confusion with electric current i(t).",
    "scenario": "Multiplying a signal by j represents a 90° counter-clockwise rotation in the complex phasor plane.",
    "intuition": "Electrical engineers use j = √-1 because the symbol 'i' is already reserved for time-varying electrical current i(t). Multiplying by j rotates a phasor 90° forward in phase.",
    "notation": [
      {
        "sym": "j",
        "name": "Imaginary Unit",
        "meaning": "j = √-1 (j² = -1)"
      }
    ],
    "formulas": [
      {
        "label": "Euler's Phasor Formula",
        "math": "e^{j\\theta} = \\cos\\theta + j\\sin\\theta",
        "desc": "Cartesian to polar conversion"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_res",
        "label": "Resistance R",
        "min": 5,
        "max": 100,
        "step": 5,
        "val": 20,
        "unit": "Ω"
      }
    ],
    "problems": [
      {
        "id": "ac2-p1",
        "title": "Problem 1: Multiplying by j",
        "statement": "What does multiplying a sinusoidal voltage signal by j do geometrically?",
        "options": [
          {
            "id": "a",
            "label": "A) Shifts its phase forward by 90 degrees",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Doubles its frequency",
            "correct": false
          }
        ],
        "solution": [
          "j = 1 ∠ 90°. Multiplying rotates the phasor by +90° in the complex plane."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-03",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "3. Capacitive Reactance (X_C = 1/ωC) & -90° Phase Lag",
    "topic": "Capacitors in AC",
    "summary": "Why capacitors block DC (0 Hz) but pass high frequency RF signals freely.",
    "scenario": "Audio tone controls bleeding high-frequency treble hiss to ground while preserving deep bass.",
    "intuition": "In AC, a capacitor opposes current with reactance X_C = 1/(2π f C). Voltage lags current by 90° because charge must accumulate before voltage builds (ELI the ICE man).",
    "notation": [
      {
        "sym": "X_C",
        "name": "Capacitive Reactance",
        "meaning": "X_C = 1 / (ω · C) in Ohms (Ω)"
      }
    ],
    "formulas": [
      {
        "label": "Capacitive Reactance Formula",
        "math": "X_C = \\frac{1}{2\\pi · f · C}",
        "desc": "Drops as frequency rises"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_cap",
        "label": "Capacitance C",
        "min": 0.1,
        "max": 20,
        "step": 0.5,
        "val": 10,
        "unit": "µF"
      }
    ],
    "problems": [
      {
        "id": "ac3-p1",
        "title": "Problem 1: Reactance at 1 kHz",
        "statement": "What is the reactance of a 10 µF capacitor at 1,000 Hz?",
        "options": [
          {
            "id": "a",
            "label": "A) 15.9 Ω",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 159 Ω",
            "correct": false
          }
        ],
        "solution": [
          "X_C = 1 / (2π · 1000 · 10e-6) = 15.915 Ω."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-04",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "4. Inductive Reactance (X_L = ωL) & +90° Phase Lead",
    "topic": "Inductors in AC",
    "summary": "Why inductors pass DC freely but choke out high-frequency AC ripple.",
    "scenario": "Ferrite choke beads on USB cables suppressing megahertz radio frequency interference.",
    "intuition": "An inductor opposes changes in current by inducing counter-EMF. Inductive reactance X_L = 2π f L rises linearly with frequency. Voltage leads current by 90°.",
    "notation": [
      {
        "sym": "X_L",
        "name": "Inductive Reactance",
        "meaning": "X_L = ω · L in Ohms (Ω)"
      }
    ],
    "formulas": [
      {
        "label": "Inductive Reactance Formula",
        "math": "X_L = 2\\pi · f · L",
        "desc": "Rises with frequency"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_ind",
        "label": "Inductance L",
        "min": 5,
        "max": 200,
        "step": 5,
        "val": 50,
        "unit": "mH"
      }
    ],
    "problems": [
      {
        "id": "ac4-p1",
        "title": "Problem 1: Inductor Reactance at 60 Hz",
        "statement": "What is the reactance of a 50 mH inductor at 60 Hz?",
        "options": [
          {
            "id": "a",
            "label": "A) 18.8 Ω",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 300 Ω",
            "correct": false
          }
        ],
        "solution": [
          "X_L = 2π · 60 · 0.050 = 18.85 Ω."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-05",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "5. Complex Impedance (Z = R + jX) & Impedance Triangle",
    "topic": "AC Opposition",
    "summary": "Combining resistance and reactance via Pythagoras in the complex plane.",
    "scenario": "Impedance matching in 50 Ω RF coaxial cables and audio transmission lines to prevent signal reflection.",
    "intuition": "Total AC opposition is Impedance Z = R + j(X_L - X_C). Magnitude is |Z| = √(R² + X²). The phase angle θ = arctan(X/R) determines power factor.",
    "notation": [
      {
        "sym": "Z",
        "name": "Impedance",
        "meaning": "Complex AC opposition: |Z| ∠ θ (Ω)"
      }
    ],
    "formulas": [
      {
        "label": "Total Impedance Magnitude",
        "math": "|Z| = \\sqrt{R^2 + (X_L - X_C)^2}",
        "desc": "Hypotenuse of the impedance triangle"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_res",
        "label": "Resistor R",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 30,
        "unit": "Ω"
      }
    ],
    "problems": [
      {
        "id": "ac5-p1",
        "title": "Problem 1: Total Impedance Magnitude",
        "statement": "A circuit has R = 30 Ω and net reactance X = 40 Ω. What is |Z|?",
        "options": [
          {
            "id": "a",
            "label": "A) 50 Ω (√(30² + 40²))",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 70 Ω",
            "correct": false
          }
        ],
        "solution": [
          "|Z| = √(900 + 1600) = √2500 = 50 Ω."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-06",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "6. Rotating Phasors & Polar Form (V = V_0 ∠ θ)",
    "topic": "Phasor Math",
    "summary": "Transforming difficult differential equations into simple algebra.",
    "scenario": "Power grid synchronizers measuring phase angle difference before closing generator circuit breakers.",
    "intuition": "A phasor represents a sinusoidal wave as a vector rotating in the complex plane at angular frequency ω. Complex arithmetic replaces differential calculus: V = I · Z.",
    "notation": [
      {
        "sym": "∠ θ",
        "name": "Phase Angle",
        "meaning": "Angular displacement in degrees or radians"
      }
    ],
    "formulas": [
      {
        "label": "Phasor Ohm's Law",
        "math": "\\hat{V} = \\hat{I} · Z",
        "desc": "Algebraic circuit analysis"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_res",
        "label": "Resistance R",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 20,
        "unit": "Ω"
      }
    ],
    "problems": [
      {
        "id": "ac6-p1",
        "title": "Problem 1: Phasor Voltage Calculation",
        "statement": "Current I = 2 ∠ -30° A flows through Z = 10 ∠ 45° Ω. What is voltage V?",
        "options": [
          {
            "id": "a",
            "label": "A) V = 20 ∠ +15° Volts",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) V = 20 ∠ -75° Volts",
            "correct": false
          }
        ],
        "solution": [
          "V = I · Z = (2 · 10) ∠ (-30° + 45°) = 20 ∠ 15° V."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-07",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "7. Real Power (W), Reactive Power (VAR) & Power Factor",
    "topic": "Power Engineering",
    "summary": "Why factories install giant capacitor banks to keep Power Factor >= 0.95.",
    "scenario": "Industrial motors drawing useless reactive current that overheats transformers without doing mechanical work.",
    "intuition": "Real power P (Watts) does useful work. Reactive power Q (Volt-Amperes Reactive) sloshes back and forth sustaining magnetic fields. Power Factor cos(φ) = P / S.",
    "notation": [
      {
        "sym": "cos(φ)",
        "name": "Power Factor",
        "meaning": "Ratio of real power to apparent power: P / S"
      }
    ],
    "formulas": [
      {
        "label": "Apparent Power Triangle",
        "math": "S = \\sqrt{P^2 + Q^2} = V_{rms} · I_{rms}",
        "desc": "Combined power in Volt-Amperes (VA)"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_res",
        "label": "Load R",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 40,
        "unit": "Ω"
      }
    ],
    "problems": [
      {
        "id": "ac7-p1",
        "title": "Problem 1: Calculating Power Factor",
        "statement": "A factory consumes 80 kW real power and 60 kVAR reactive power. What is its Power Factor?",
        "options": [
          {
            "id": "a",
            "label": "A) PF = 0.80 (cos φ = 80 / 100)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) PF = 1.00",
            "correct": false
          }
        ],
        "solution": [
          "S = √(80² + 60²) = 100 kVA. PF = 80 / 100 = 0.80."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-08",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "8. Passive RC Low-Pass & High-Pass Filters",
    "topic": "Frequency Filtering",
    "summary": "The -3 dB cutoff frequency f_c = 1 / (2πRC) where output power drops by half.",
    "scenario": "Separating deep bass frequencies from treble in loudspeaker crossover networks.",
    "intuition": "A low-pass filter passes frequencies below cutoff f_c = 1/(2πRC) and attenuates higher frequencies by 20 dB per decade. A high-pass filter reverses the resistor and capacitor positions.",
    "notation": [
      {
        "sym": "f_c",
        "name": "Cutoff Frequency",
        "meaning": "Half-power (-3 dB) frequency threshold"
      }
    ],
    "formulas": [
      {
        "label": "Cutoff Frequency Formula",
        "math": "f_c = \\frac{1}{2\\pi · R · C}",
        "desc": "Standard RC filter cutoff"
      }
    ],
    "simType": "rc_circuit",
    "controls": [
      {
        "id": "rc_resistance",
        "label": "Resistor R",
        "min": 100,
        "max": 10000,
        "step": 100,
        "val": 1000,
        "unit": "Ω"
      },
      {
        "id": "rc_capacitance",
        "label": "Capacitor C",
        "min": 0.1,
        "max": 10,
        "step": 0.1,
        "val": 1.0,
        "unit": "µF"
      }
    ],
    "problems": [
      {
        "id": "ac8-p1",
        "title": "Problem 1: Filter Cutoff Sizing",
        "statement": "With R = 1.0 kΩ and C = 0.1 µF, what is cutoff frequency f_c?",
        "options": [
          {
            "id": "a",
            "label": "A) 1,591 Hz (1.59 kHz)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 150 Hz",
            "correct": false
          }
        ],
        "solution": [
          "f_c = 1 / (2π · 1000 · 0.1e-6) = 1 / (6.283e-4) = 1,591.5 Hz."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-09",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "9. Series & Parallel RLC Resonance (f_0 = 1 / 2π√LC)",
    "topic": "Tuned Circuits",
    "summary": "Tuning into radio stations by canceling inductive and capacitive reactances.",
    "scenario": "AM and FM radio tuners selecting one specific broadcast frequency while completely rejecting adjacent channels.",
    "intuition": "At resonance, X_L = X_C. The reactances cancel out, leaving pure resistance R. In series RLC, impedance reaches minimum; in parallel, impedance reaches maximum.",
    "notation": [
      {
        "sym": "f_0",
        "name": "Resonant Frequency",
        "meaning": "Frequency where X_L = X_C (Hz)"
      }
    ],
    "formulas": [
      {
        "label": "Resonant Frequency Formula",
        "math": "f_0 = \\frac{1}{2\\pi · \\sqrt{L · C}}",
        "desc": "Undamped natural LC resonance"
      }
    ],
    "simType": "rlc_resonance",
    "controls": [
      {
        "id": "rlc_ind",
        "label": "Inductance L",
        "min": 10,
        "max": 200,
        "step": 10,
        "val": 100,
        "unit": "mH"
      },
      {
        "id": "rlc_cap",
        "label": "Capacitance C",
        "min": 0.1,
        "max": 20,
        "step": 0.5,
        "val": 2.5,
        "unit": "µF"
      }
    ],
    "problems": [
      {
        "id": "ac9-p1",
        "title": "Problem 1: AM Radio Tank Sizing",
        "statement": "An LC tank has L = 100 µH and C = 250 pF. What is resonant frequency f_0?",
        "options": [
          {
            "id": "a",
            "label": "A) 1.007 MHz (AM Broadcast Band)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 100 kHz",
            "correct": false
          }
        ],
        "solution": [
          "f_0 = 1 / (2π · √(100e-6 · 250e-12)) = 1,006,584 Hz ≈ 1.01 MHz."
        ]
      }
    ]
  },
  {
    "id": "electronics_ac-10",
    "trackId": "electronics_ac",
    "trackTitle": "AC Electronics, Impedance & Filters",
    "trackIcon": "📻",
    "title": "10. Op-Amps: The Golden Rules & Active Filters",
    "topic": "Operational Amplifiers",
    "summary": "Infinite input impedance and negative feedback virtual short: V+ = V-.",
    "scenario": "Conditioning low-voltage thermocouple sensors with high common-mode noise rejection.",
    "intuition": "Golden Rules: (1) Inputs draw zero current (I+ = I- = 0). (2) Negative feedback forces V- = V+. Active filters use op-amps to filter signals without signal attenuation.",
    "notation": [
      {
        "sym": "A_v",
        "name": "Voltage Gain",
        "meaning": "Output voltage amplitude / input voltage amplitude"
      }
    ],
    "formulas": [
      {
        "label": "Non-Inverting Op-Amp Gain",
        "math": "V_{out} = V_{in} · \\left(1 + \\frac{R_f}{R_{in}}\\right)",
        "desc": "Stable active amplification"
      }
    ],
    "simType": "mosfet_opamp",
    "controls": [
      {
        "id": "op_rf",
        "label": "Feedback R_f",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 90,
        "unit": "kΩ"
      },
      {
        "id": "op_r1",
        "label": "Input R_1",
        "min": 1,
        "max": 20,
        "step": 1,
        "val": 10,
        "unit": "kΩ"
      }
    ],
    "problems": [
      {
        "id": "ac10-p1",
        "title": "Problem 1: Non-Inverting Op-Amp Gain",
        "statement": "With R_f = 90 kΩ and R_in = 10 kΩ, what is non-inverting gain A_v?",
        "options": [
          {
            "id": "a",
            "label": "A) Gain = 10× (1 + 90/10)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Gain = 9×",
            "correct": false
          }
        ],
        "solution": [
          "A_v = 1 + (90 / 10) = 1 + 9 = 10×."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-01",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "1. Magnetic Fields & Flux Density B",
    "topic": "Magnetism Basics",
    "summary": "Magnetic field lines, dipole moments, and permanent magnets.",
    "scenario": "Neodymium N52 permanent magnets generating 1.4 Tesla fields inside electric vehicle motors.",
    "intuition": "Magnetic fields are vector fields created by moving electric charges or electron spin dipoles. Flux density B is measured in Teslas (T). Field lines always point from North to South externally.",
    "notation": [
      {
        "sym": "B",
        "name": "Magnetic Flux Density",
        "meaning": "Field strength in Teslas (T)"
      }
    ],
    "formulas": [
      {
        "label": "Magnetic Dipole Moment",
        "math": "\\tau = \\mathbf{m} \\times \\mathbf{B}",
        "desc": "Torque on magnetic dipole"
      }
    ],
    "simType": "faraday_induction",
    "controls": [
      {
        "id": "mag_bfield",
        "label": "Magnet Strength B",
        "min": 0.1,
        "max": 2.0,
        "step": 0.1,
        "val": 1.2,
        "unit": "T"
      }
    ],
    "problems": [
      {
        "id": "em1-p1",
        "title": "Problem 1: Neodymium vs Earth Field",
        "statement": "Earth's field is ~50 µT. How many times stronger is a 1.2 T neodymium magnet?",
        "options": [
          {
            "id": "a",
            "label": "A) 24,000 times stronger!",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 100 times",
            "correct": false
          }
        ],
        "solution": [
          "Ratio = 1.2 / (50e-6) = 24,000×."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-02",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "2. Magnetic Flux (Φ_B = ∫ B · dA)",
    "topic": "Flux Linkage",
    "summary": "Measuring total magnetic field lines penetrating a coil surface area.",
    "scenario": "Transformers concentrating magnetic flux through laminated silicon steel cores to minimize leakage.",
    "intuition": "Magnetic flux Φ_B represents the surface integral of field B perpendicular to area A: Φ_B = B · A · cos(θ). It is measured in Webers (Wb; 1 Wb = 1 T·m²).",
    "notation": [
      {
        "sym": "Φ_B",
        "name": "Magnetic Flux",
        "meaning": "Field lines through surface (Webers, Wb)"
      }
    ],
    "formulas": [
      {
        "label": "Magnetic Flux Equation",
        "math": "\\Phi_B = B · A · \\cos\\theta",
        "desc": "Maximum when perpendicular"
      }
    ],
    "simType": "faraday_induction",
    "controls": [
      {
        "id": "mag_bfield",
        "label": "Field B (T)",
        "min": 0.1,
        "max": 2.0,
        "step": 0.1,
        "val": 0.5,
        "unit": "T"
      }
    ],
    "problems": [
      {
        "id": "em2-p1",
        "title": "Problem 1: Calculating Magnetic Flux",
        "statement": "A field of B = 0.5 T passes perpendicular through a coil of area A = 0.04 m². What is Φ_B?",
        "options": [
          {
            "id": "a",
            "label": "A) 0.020 Webers (Wb)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 12.5 Wb",
            "correct": false
          }
        ],
        "solution": [
          "Φ_B = B · A = 0.5 · 0.04 = 0.020 Wb."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-03",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "3. Gauss's Law for Electricity (∇ · E = ρ/ε_0)",
    "topic": "Maxwell Eq 1",
    "summary": "Electric charges are the physical sources and sinks of electric fields.",
    "scenario": "Electric field divergence leaving positive protons and terminating on negative electrons.",
    "intuition": "Gauss's Law states that net electric flux through any closed surface equals total enclosed charge divided by permittivity ε_0. In differential form: ∇ · E = ρ / ε_0.",
    "notation": [
      {
        "sym": "∇ · E",
        "name": "Divergence of E",
        "meaning": "Outward flux per unit volume (C/m³ / (F/m))"
      }
    ],
    "formulas": [
      {
        "label": "Gauss's Law (Differential)",
        "math": "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}",
        "desc": "Charges create electric divergence"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_amp",
        "label": "E-Field Amplitude",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": "V/m"
      }
    ],
    "problems": [
      {
        "id": "em3-p1",
        "title": "Problem 1: Divergence in Free Space",
        "statement": "What is the divergence ∇ · E in free space where charge density ρ = 0?",
        "options": [
          {
            "id": "a",
            "label": "A) ∇ · E = 0 (Field lines cannot start or end in empty space)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Infinite",
            "correct": false
          }
        ],
        "solution": [
          "Without free charge (ρ = 0), divergence is identically zero."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-04",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "4. Gauss's Law for Magnetism (∇ · B = 0)",
    "topic": "Maxwell Eq 2",
    "summary": "No magnetic monopoles exist in the universe.",
    "scenario": "If you cut a bar magnet in half, you never isolate a North pole; you get two smaller dipoles!",
    "intuition": "Because there are no isolated magnetic charges (monopoles), magnetic field lines never start or stop; they always form continuous closed loops: ∇ · B = 0.",
    "notation": [
      {
        "sym": "∇ · B",
        "name": "Divergence of B",
        "meaning": "Always exactly ZERO everywhere"
      }
    ],
    "formulas": [
      {
        "label": "Gauss's Law for Magnetism",
        "math": "\\nabla \\cdot \\mathbf{B} = 0",
        "desc": "Magnetic lines form closed continuous loops"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_amp",
        "label": "Field Strength",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "em4-p1",
        "title": "Problem 1: Meaning of ∇ · B = 0",
        "statement": "What does ∇ · B = 0 physically guarantee about magnetic field lines?",
        "options": [
          {
            "id": "a",
            "label": "A) Magnetic lines always form continuous closed loops",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Magnetism is zero",
            "correct": false
          }
        ],
        "solution": [
          "Zero divergence proves magnetic lines have no beginning or end points; loops only."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-05",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "5. Faraday's Law of Induction (∇ × E = -∂B/∂t)",
    "topic": "Maxwell Eq 3",
    "summary": "A changing magnetic field curls an electric field to drive current.",
    "scenario": "Electric power generators spinning copper coils in dams and wind turbines.",
    "intuition": "Whenever magnetic flux through a loop changes over time, an Electromotive Force (EMF) is induced: EMF = -N (dΦ/dt). In differential form: ∇ × E = -∂B/∂t.",
    "notation": [
      {
        "sym": "∇ × E",
        "name": "Curl of E",
        "meaning": "Circulating electric field density (V/m²)"
      }
    ],
    "formulas": [
      {
        "label": "Faraday's Law of Induction",
        "math": "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}",
        "desc": "Changing B generates curling E"
      }
    ],
    "simType": "faraday_induction",
    "controls": [
      {
        "id": "mag_turns",
        "label": "Coil Turns N",
        "min": 10,
        "max": 500,
        "step": 10,
        "val": 100,
        "unit": "turns"
      }
    ],
    "problems": [
      {
        "id": "em5-p1",
        "title": "Problem 1: Generator Induced EMF",
        "statement": "Magnetic flux drops by 0.10 Wb in 0.02 seconds through a 100-turn coil. What EMF is induced?",
        "options": [
          {
            "id": "a",
            "label": "A) 500 Volts (N · ΔΦ / Δt)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 5.0 Volts",
            "correct": false
          }
        ],
        "solution": [
          "EMF = 100 · (0.10 / 0.02) = 100 · 5 = 500 V."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-06",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "6. Lenz's Law & Eddy Current Braking",
    "topic": "Magnetic Inertia",
    "summary": "Nature resists changing magnetic states.",
    "scenario": "Roller coasters stopping smoothly using copper fins dropping between permanent magnets with zero friction or pads.",
    "intuition": "The minus sign in Faraday's law represents Lenz's Law: induced currents flow in whatever direction creates a secondary magnetic field that opposes the change that created it.",
    "notation": [
      {
        "sym": "-",
        "name": "Lenz Negative Sign",
        "meaning": "Indicates reactive opposition to change"
      }
    ],
    "formulas": [
      {
        "label": "Lenz's Law Principle",
        "math": "\\mathcal{E} = -\\frac{d\\Phi_B}{dt}",
        "desc": "Opposes flux variation"
      }
    ],
    "simType": "faraday_induction",
    "controls": [
      {
        "id": "mag_speed",
        "label": "Magnet Velocity v",
        "min": 0.1,
        "max": 5.0,
        "step": 0.1,
        "val": 2.0,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "em6-p1",
        "title": "Problem 1: Magnet in Copper Pipe",
        "statement": "When a magnet falls through a copper pipe, why does it fall at a slow, constant speed?",
        "options": [
          {
            "id": "a",
            "label": "A) Induced eddy currents create a field that repels the magnet upward",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Copper is sticky",
            "correct": false
          }
        ],
        "solution": [
          "Lenz's law: induced circulating currents create an opposing magnetic field that counters the motion."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-07",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "7. Ampère's Circuital Law & Solenoid Fields",
    "topic": "Current-Generated Magnetism",
    "summary": "Electric currents create looping magnetic fields around conductors.",
    "scenario": "Magnetic Resonance Imaging (MRI) superconducting coils generating 3.0 Tesla magnetic fields.",
    "intuition": "Ampère's law states that line integral of B around a closed loop equals μ_0 times enclosed electric current: ∮ B · dl = μ_0 I_enc. Inside a long solenoid, B = μ_0 n I.",
    "notation": [
      {
        "sym": "μ_0",
        "name": "Vacuum Permeability",
        "meaning": "4π × 10⁻⁷ H/m"
      }
    ],
    "formulas": [
      {
        "label": "Solenoid Magnetic Field",
        "math": "B = \\mu_0 · n · I",
        "desc": "Uniform field inside tightly wound coil"
      }
    ],
    "simType": "faraday_induction",
    "controls": [
      {
        "id": "mag_turns",
        "label": "Turns / meter",
        "min": 100,
        "max": 2000,
        "step": 100,
        "val": 1000,
        "unit": "n"
      }
    ],
    "problems": [
      {
        "id": "em7-p1",
        "title": "Problem 1: Solenoid Field Strength",
        "statement": "A solenoid with 1,000 turns/m carries 5.0 Amps in air. What is internal field B?",
        "options": [
          {
            "id": "a",
            "label": "A) B = 6.28 mT",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 100 T",
            "correct": false
          }
        ],
        "solution": [
          "B = 4π×10⁻⁷ · 1000 · 5 = 0.00628 T = 6.28 mT."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-08",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "8. Maxwell's Displacement Current (∂E/∂t)",
    "topic": "Maxwell Eq 4",
    "summary": "A changing electric field creates a magnetic field.",
    "scenario": "Completing the mathematical puzzle of capacitor charging currents and unifying electromagnetism.",
    "intuition": "Maxwell added the term μ_0 ε_0 (∂E/∂t) to Ampère's Law, proving that changing electric fields generate curling magnetic fields even across vacuum gaps where no physical charges flow.",
    "notation": [
      {
        "sym": "∂E/∂t",
        "name": "Displacement Term",
        "meaning": "Time rate of change of electric field"
      }
    ],
    "formulas": [
      {
        "label": "Ampère-Maxwell Law",
        "math": "\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\mathbf{E}}{\\partial t}",
        "desc": "Currents and changing E curl B"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_freq",
        "label": "Frequency (GHz)",
        "min": 0.5,
        "max": 4.0,
        "step": 0.1,
        "val": 1.5,
        "unit": "GHz"
      }
    ],
    "problems": [
      {
        "id": "em8-p1",
        "title": "Problem 1: Why Add Displacement Current?",
        "statement": "Why did Maxwell add displacement current to Ampère's Law?",
        "options": [
          {
            "id": "a",
            "label": "A) To preserve charge conservation across capacitor plates",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) To increase voltage",
            "correct": false
          }
        ],
        "solution": [
          "Between capacitor plates, no charges flow across the vacuum gap; changing E acts as a virtual displacement current that generates B!"
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-09",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "9. EM Wave Propagation at Light Speed (c = 1/√μ_0 ε_0)",
    "topic": "Wave Derivation",
    "summary": "Unifying electricity, magnetism, and light into one self-propagating wave equation.",
    "scenario": "Wi-Fi, radar, cell phones, and sunlight traveling at 300,000 km/s through deep space vacuum.",
    "intuition": "Combining Faraday's law and Ampère-Maxwell law in vacuum yields the wave equation ∇²E = (1/c²) ∂²E/∂t², where wave speed is c = 1/√(μ_0 ε_0) ≈ 3.0 × 10⁸ m/s.",
    "notation": [
      {
        "sym": "c",
        "name": "Speed of Light",
        "meaning": "299,792,458 m/s in vacuum"
      }
    ],
    "formulas": [
      {
        "label": "Speed of Light Formula",
        "math": "c = \\frac{1}{\\sqrt{\\mu_0 · \\varepsilon_0}}",
        "desc": "Derived directly from vacuum permeability and permittivity!"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_freq",
        "label": "Frequency (GHz)",
        "min": 0.5,
        "max": 3.0,
        "step": 0.1,
        "val": 1.5,
        "unit": "GHz"
      }
    ],
    "problems": [
      {
        "id": "em9-p1",
        "title": "Problem 1: Calculating Speed of Light",
        "statement": "Using μ_0 = 4π×10⁻⁷ and ε_0 = 8.854×10⁻¹², calculate wave speed c.",
        "options": [
          {
            "id": "a",
            "label": "A) 2.998 × 10⁸ m/s (The Speed of Light!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 343 m/s",
            "correct": false
          }
        ],
        "solution": [
          "c = 1 / √(4π×10⁻⁷ · 8.854×10⁻¹²) = 299,792,458 m/s."
        ]
      }
    ]
  },
  {
    "id": "mag_maxwell-10",
    "trackId": "mag_maxwell",
    "trackTitle": "Electromagnetism & Maxwell's Equations",
    "trackIcon": "🧲",
    "title": "10. Lorentz Force & Motor Torque (F = I(L × B))",
    "topic": "Electromechanical Power",
    "summary": "How magnetic fields exert mechanical force on current-carrying conductors.",
    "scenario": "Electric vehicles delivering 500 N·m of instant acceleration torque.",
    "intuition": "A charge q moving with velocity v in magnetic field B experiences Lorentz force F = q(v × B). For a wire of length L carrying current I: F = I (L × B). In a motor, this generates continuous rotor torque.",
    "notation": [
      {
        "sym": "F",
        "name": "Lorentz Force",
        "meaning": "Motor force in Newtons (N)"
      }
    ],
    "formulas": [
      {
        "label": "Conductor Lorentz Force",
        "math": "\\mathbf{F} = I · (\\mathbf{L} \\times \\mathbf{B})",
        "desc": "Force perpendicular to both current and magnetic field"
      }
    ],
    "simType": "faraday_induction",
    "controls": [
      {
        "id": "mag_bfield",
        "label": "Magnetic Field B",
        "min": 0.5,
        "max": 2.0,
        "step": 0.1,
        "val": 1.5,
        "unit": "T"
      }
    ],
    "problems": [
      {
        "id": "em10-p1",
        "title": "Problem 1: Motor Force on a Wire",
        "statement": "A 0.20m wire carries 10A perpendicular to a 1.5 T field. What force is exerted on the wire?",
        "options": [
          {
            "id": "a",
            "label": "A) 3.0 Newtons (F = I · L · B)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 30 Newtons",
            "correct": false
          }
        ],
        "solution": [
          "F = 10 · 0.20 · 1.5 = 3.0 N."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-01",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "1. Wave Speed, Frequency & Wavelength (v = f·λ)",
    "topic": "Wave Kinematics",
    "summary": "The universal relationship governing all acoustic, optical, and electromagnetic waves.",
    "scenario": "Why deep bass notes travel through reinforced concrete walls while high treble is blocked.",
    "intuition": "A wave transmits energy through space without permanently transporting matter. Wave speed v = f · λ is a constant property of the medium.",
    "notation": [
      {
        "sym": "v",
        "name": "Wave Speed",
        "meaning": "Propagation velocity in medium (m/s)"
      },
      {
        "sym": "f",
        "name": "Frequency",
        "meaning": "Cycles per second (Hz)"
      },
      {
        "sym": "λ",
        "name": "Wavelength",
        "meaning": "Distance between crests (m)"
      }
    ],
    "formulas": [
      {
        "label": "Universal Wave Equation",
        "math": "v = f · \\lambda",
        "desc": "Speed equals frequency times wavelength"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "opt_angle",
        "label": "Angle θ",
        "min": 10,
        "max": 80,
        "step": 5,
        "val": 45,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "w1-p1",
        "title": "Problem 1: Sound Wavelength",
        "statement": "A sound wave at 440 Hz (Concert Pitch A4) travels in air at 343 m/s. What is its wavelength λ?",
        "options": [
          {
            "id": "a",
            "label": "A) 0.780 meters (78 cm)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 4.40 meters",
            "correct": false
          }
        ],
        "solution": [
          "λ = v / f = 343 / 440 = 0.7795 m ≈ 78 cm."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-02",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "2. Sound Pressure Level & The Decibel Scale (dB SPL)",
    "topic": "Acoustics",
    "summary": "Why human hearing is measured logarithmically across 6 orders of magnitude.",
    "scenario": "OSHA industrial noise regulations limiting 8-hour worker exposure to 85 dBA.",
    "intuition": "Because the human ear senses pressures from 20 µPa to 20 Pa (a factor of 1,000,000!), engineers use decibels: SPL = 20 log10(P / P_0).",
    "notation": [
      {
        "sym": "SPL",
        "name": "Sound Pressure Level",
        "meaning": "Logarithmic decibels (dB)"
      },
      {
        "sym": "P_0",
        "name": "Threshold Pressure",
        "meaning": "20 µPa (hearing threshold)"
      }
    ],
    "formulas": [
      {
        "label": "Sound Pressure Level Equation",
        "math": "\\text{SPL} = 20 · \\log_{10}\\left(\\frac{P}{P_0}\\right)",
        "desc": "Decibels relative to 20 µPa"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "snd_spl",
        "label": "Sound Pressure (dB)",
        "min": 40,
        "max": 120,
        "step": 5,
        "val": 80,
        "unit": "dB"
      }
    ],
    "problems": [
      {
        "id": "w2-p1",
        "title": "Problem 1: SPL from Pressure",
        "statement": "What is the SPL of a sound pressure of 0.20 Pa (P_0 = 20 µPa)?",
        "options": [
          {
            "id": "a",
            "label": "A) 80 dB SPL",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 10 dB SPL",
            "correct": false
          }
        ],
        "solution": [
          "SPL = 20 · log10(0.20 / 20e-6) = 20 · log10(10,000) = 20 · 4 = 80 dB."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-03",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "3. Decibel Addition: The +3 dB Rule for Noise Sources",
    "topic": "Acoustic Power",
    "summary": "Why two identical 80 dB machines produce 83 dB, NOT 160 dB.",
    "scenario": "Airport and highway noise barrier engineering.",
    "intuition": "Uncorrelated acoustic sound powers add linearly (W_tot = W1 + W2). In decibels, doubling sound power adds exactly 10 log10(2) = +3.01 dB.",
    "notation": [
      {
        "sym": "+3 dB",
        "name": "Power Doubling",
        "meaning": "100% increase in raw acoustic power"
      }
    ],
    "formulas": [
      {
        "label": "Decibel Power Sum",
        "math": "L_{tot} = 10 · \\log_{10}\\left(10^{\\frac{L_1}{10}} + 10^{\\frac{L_2}{10}}\\right)",
        "desc": "Incoherent noise summation"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "snd_spl",
        "label": "Single Source SPL",
        "min": 50,
        "max": 100,
        "step": 5,
        "val": 85,
        "unit": "dB"
      }
    ],
    "problems": [
      {
        "id": "w3-p1",
        "title": "Problem 1: Adding Equal Sources",
        "statement": "Two identical diesel generators each produce 85 dB. What is combined sound level?",
        "options": [
          {
            "id": "a",
            "label": "A) 88 dB (+3 dB for double power)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 170 dB",
            "correct": false
          }
        ],
        "solution": [
          "85 dB + 10·log10(2) = 85 + 3.01 = 88 dB."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-04",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "4. Standing Waves & Acoustic Pipe Resonance",
    "topic": "Acoustic Cavities",
    "summary": "Resonant harmonics in organ pipes, exhaust headers, and musical horns.",
    "scenario": "Tuning car intake runners to ram air into cylinders at specific engine RPMs via Helmholtz resonance.",
    "intuition": "Reflections at open and closed pipe boundaries create stationary standing wave nodes and antinodes. In an open-open pipe, resonance occurs at f_n = n v / (2L).",
    "notation": [
      {
        "sym": "f_n",
        "name": "Harmonic Frequency",
        "meaning": "Resonant frequency of mode n (Hz)"
      }
    ],
    "formulas": [
      {
        "label": "Open-Open Pipe Resonance",
        "math": "f_n = \\frac{n · v}{2L}",
        "desc": "n = 1, 2, 3..."
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "snd_spl",
        "label": "Acoustic SPL",
        "min": 40,
        "max": 110,
        "step": 5,
        "val": 75,
        "unit": "dB"
      }
    ],
    "problems": [
      {
        "id": "w4-p1",
        "title": "Problem 1: Organ Pipe Fundamental",
        "statement": "In an open-open pipe of length L = 1.0 m (v = 343 m/s), what is fundamental f_1?",
        "options": [
          {
            "id": "a",
            "label": "A) 171.5 Hz (v / 2L)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 343 Hz",
            "correct": false
          }
        ],
        "solution": [
          "f_1 = 343 / (2 · 1.0) = 171.5 Hz."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-05",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "5. The Doppler Effect in Sound & Radar",
    "topic": "Frequency Shift",
    "summary": "Why a vehicle siren drops in pitch as it speeds past a stationary listener.",
    "scenario": "Police radar speed guns and weather Doppler radar detecting rotating tornadic supercells.",
    "intuition": "As a sound source moves toward an observer, wave crests are bunched together in front, shortening wavelength and raising perceived frequency: f' = f [v / (v - v_s)].",
    "notation": [
      {
        "sym": "f'",
        "name": "Observed Frequency",
        "meaning": "Shifted frequency heard by observer"
      }
    ],
    "formulas": [
      {
        "label": "Doppler Frequency Shift",
        "math": "f' = f · \\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)",
        "desc": "Upper signs for moving toward each other"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "opt_angle",
        "label": "Angle",
        "min": 10,
        "max": 80,
        "step": 5,
        "val": 45,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "w5-p1",
        "title": "Problem 1: Approaching Siren Pitch",
        "statement": "A 1,000 Hz siren approaches at 34.3 m/s (v_sound = 343 m/s). What pitch is heard?",
        "options": [
          {
            "id": "a",
            "label": "A) 1,111 Hz (Higher pitch)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 900 Hz",
            "correct": false
          }
        ],
        "solution": [
          "f' = 1000 · [343 / (343 - 34.3)] = 1000 · (343 / 308.7) = 1,111 Hz."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-06",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "6. Refractive Index & Speed of Light in Glass",
    "topic": "Optics Basics",
    "summary": "Light slowing down from 300,000 km/s in vacuum to 200,000 km/s in glass.",
    "scenario": "Prescription eyeglass lenses bending light to focus crisp images onto the human retina.",
    "intuition": "The refractive index n = c / v measures how much light slows down inside a dielectric material due to atomic polarization.",
    "notation": [
      {
        "sym": "n",
        "name": "Refractive Index",
        "meaning": "Ratio c / v (Air ≈ 1.0, Glass ≈ 1.5)"
      }
    ],
    "formulas": [
      {
        "label": "Refractive Index Definition",
        "math": "n = \\frac{c}{v}",
        "desc": "Speed of light in material is v = c / n"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "opt_n1",
        "label": "Index n1",
        "min": 1.3,
        "max": 1.8,
        "step": 0.05,
        "val": 1.5,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "w6-p1",
        "title": "Problem 1: Speed of Light in Crown Glass",
        "statement": "Crown glass has n = 1.50. What is the speed of light in this glass?",
        "options": [
          {
            "id": "a",
            "label": "A) 2.00 × 10⁸ m/s (c / n)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 3.00 × 10⁸ m/s",
            "correct": false
          }
        ],
        "solution": [
          "v = c / n = 3.0e8 / 1.50 = 2.0e8 m/s."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-07",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "7. Snell's Law of Refraction (n_1 sin θ_1 = n_2 sin θ_2)",
    "topic": "Ray Optics",
    "summary": "Predicting the exact bending angle of light across dielectric boundaries.",
    "scenario": "Camera lens design eliminating chromatic aberration and geometric distortion.",
    "intuition": "By Fermat's Principle of Least Time, light takes the quickest path between two points. Across an interface, n_1 sin(θ_1) = n_2 sin(θ_2).",
    "notation": [
      {
        "sym": "θ_1, θ_2",
        "name": "Incident & Refracted Angles",
        "meaning": "Measured relative to surface normal"
      }
    ],
    "formulas": [
      {
        "label": "Snell's Law",
        "math": "n_1 · \\sin\\theta_1 = n_2 · \\sin\\theta_2",
        "desc": "Refraction across boundary"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "opt_angle",
        "label": "Incident Angle θ1 (°)",
        "min": 0,
        "max": 80,
        "step": 5,
        "val": 30,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "w7-p1",
        "title": "Problem 1: Refraction into Water",
        "statement": "Light passes from air (n1 = 1.0) into water (n2 = 1.33) at θ1 = 30°. What is angle θ2?",
        "options": [
          {
            "id": "a",
            "label": "A) 22.1 degrees",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 45.0 degrees",
            "correct": false
          }
        ],
        "solution": [
          "sin θ2 = (1.0 · sin 30°) / 1.33 = 0.50 / 1.33 = 0.3759 => θ2 = 22.08°."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-08",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "8. Critical Angle & Total Internal Reflection (TIR)",
    "topic": "Fiber Optics",
    "summary": "Trapping 100% of light inside glass strands across oceans.",
    "scenario": "Medical endoscopes and high-speed transoceanic internet data cables.",
    "intuition": "When light travels from a denser medium (n1) toward a rarer medium (n2), beyond the critical angle θ_c = arcsin(n2 / n1), refraction ceases completely and 100.0% of light reflects internally.",
    "notation": [
      {
        "sym": "θ_c",
        "name": "Critical Angle",
        "meaning": "θ_c = arcsin(n2 / n1)"
      }
    ],
    "formulas": [
      {
        "label": "Critical Angle Formula",
        "math": "\\theta_c = \\arcsin\\left(\\frac{n_2}{n_1}\\right)",
        "desc": "Only valid when n1 > n2"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "opt_n1",
        "label": "Core n1",
        "min": 1.4,
        "max": 1.7,
        "step": 0.02,
        "val": 1.5,
        "unit": ""
      },
      {
        "id": "opt_n2",
        "label": "Clad n2",
        "min": 1.3,
        "max": 1.5,
        "step": 0.02,
        "val": 1.4,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "w8-p1",
        "title": "Problem 1: Fiber Critical Angle",
        "statement": "A fiber core has n1 = 1.50 and cladding has n2 = 1.40. What is critical angle θ_c?",
        "options": [
          {
            "id": "a",
            "label": "A) 68.96 degrees",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 45.0 degrees",
            "correct": false
          }
        ],
        "solution": [
          "θ_c = arcsin(1.40 / 1.50) = arcsin(0.9333) = 68.96°."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-09",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "9. Diffraction & Interference: Wave Nature of Light",
    "topic": "Wave Interference",
    "summary": "Light waves interfering to create bright and dark fringe bands.",
    "scenario": "Anti-reflective optical coatings on smartphone camera lenses cancelling unwanted surface reflections.",
    "intuition": "When waves pass through narrow slits, they bend (diffraction) and interfere constructively (bright fringes) or destructively (dark fringes): d sin θ = m λ.",
    "notation": [
      {
        "sym": "m",
        "name": "Fringe Order",
        "meaning": "Integer m = 0, ±1, ±2..."
      }
    ],
    "formulas": [
      {
        "label": "Double Slit Interference",
        "math": "d · \\sin\\theta = m · \\lambda",
        "desc": "Constructive interference condition"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "opt_angle",
        "label": "Angle",
        "min": 10,
        "max": 80,
        "step": 5,
        "val": 45,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "w9-p1",
        "title": "Problem 1: Fringe Spacing Effect",
        "statement": "In a double-slit experiment, increasing slit separation d causes fringe spacing to:",
        "options": [
          {
            "id": "a",
            "label": "A) Decrease (fringes pack closer together)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Increase",
            "correct": false
          }
        ],
        "solution": [
          "Fringe spacing y = (λ · L) / d is inversely proportional to slit separation d."
        ]
      }
    ]
  },
  {
    "id": "waves_optics-10",
    "trackId": "waves_optics",
    "trackTitle": "Sound, Waves & Optics",
    "trackIcon": "🌊",
    "title": "10. Light Attenuation & Optical Link Budgets (dB)",
    "topic": "Fiber Telecommunications",
    "summary": "Calculating signal decay in glass per kilometer.",
    "scenario": "Undersea fiber cables requiring erbium-doped optical amplifiers every 70 km to restore power.",
    "intuition": "Light attenuation in silica fiber is measured in dB/km (typically 0.20 dB/km at 1550 nm). Total loss in dB equals unit loss multiplied by distance.",
    "notation": [
      {
        "sym": "dB/km",
        "name": "Attenuation Rate",
        "meaning": "Loss rate per kilometer"
      }
    ],
    "formulas": [
      {
        "label": "Fiber Power Loss",
        "math": "P_{loss}(dB) = \\alpha · L_{km}",
        "desc": "Linear loss in decibel space"
      }
    ],
    "simType": "sound_optics",
    "controls": [
      {
        "id": "opt_n1",
        "label": "Index n",
        "min": 1.4,
        "max": 1.6,
        "step": 0.05,
        "val": 1.48,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "w10-p1",
        "title": "Problem 1: 50 km Fiber Loss",
        "statement": "A fiber with 0.20 dB/km loss runs 50 km. What is total power attenuation?",
        "options": [
          {
            "id": "a",
            "label": "A) 10.0 dB loss (Leaves 10% of transmitted power)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 50 dB loss",
            "correct": false
          }
        ],
        "solution": [
          "Loss = 0.20 dB/km · 50 km = 10.0 dB. 10 dB loss leaves 10% of original optical power."
        ]
      }
    ]
  },
  {
    "id": "quantum-01",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "1. Blackbody Radiation & Planck's Quantum of Action",
    "topic": "Quantum Dawn",
    "summary": "Why classical physics predicted an 'Ultraviolet Catastrophe' and failed.",
    "scenario": "Incandescent light bulbs and infrared thermal night vision cameras.",
    "intuition": "Classical physics predicted vibrating atoms emit infinite ultraviolet energy. Max Planck resolved the crisis in 1900 by postulating that energy is emitted in discrete packets: E = h · f.",
    "notation": [
      {
        "sym": "h",
        "name": "Planck's Constant",
        "meaning": "6.626 × 10⁻³⁴ J·s"
      }
    ],
    "formulas": [
      {
        "label": "Planck's Energy Quantum",
        "math": "E = h · f",
        "desc": "Discrete energy packets"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_particle_energy",
        "label": "Photon Energy (eV)",
        "min": 1,
        "max": 5,
        "step": 0.1,
        "val": 2.5,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q1-p1",
        "title": "Problem 1: Planck's Hypothesis",
        "statement": "What was Max Planck's revolutionary hypothesis in 1900?",
        "options": [
          {
            "id": "a",
            "label": "A) Energy is emitted in discrete packets (quanta) E = h·f",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Light has infinite speed",
            "correct": false
          }
        ],
        "solution": [
          "Planck resolved the ultraviolet catastrophe by postulating energy quantization E = n · h · f."
        ]
      }
    ]
  },
  {
    "id": "quantum-02",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "2. The Photoelectric Effect: Light as Photons (E = hf)",
    "topic": "Photons",
    "summary": "Why dim UV light ejects electrons while blinding red light does nothing.",
    "scenario": "Solar panels converting sunlight photons directly into electric current.",
    "intuition": "Einstein proved light is made of particles called photons. An electron is ejected only if a single photon has energy hf exceeding the material's work function Φ: K_max = hf - Φ.",
    "notation": [
      {
        "sym": "Φ",
        "name": "Work Function",
        "meaning": "Minimum energy to free an electron (eV)"
      }
    ],
    "formulas": [
      {
        "label": "Photoelectric Equation",
        "math": "K_{max} = h · f - \\Phi",
        "desc": "Electron kinetic energy"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_particle_energy",
        "label": "Energy E",
        "min": 1,
        "max": 5,
        "step": 0.1,
        "val": 3.0,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q2-p1",
        "title": "Problem 1: Green Photon Energy",
        "statement": "What is the energy of a green photon at f = 5.5 × 10¹⁴ Hz (h = 6.626×10⁻³⁴ J·s)?",
        "options": [
          {
            "id": "a",
            "label": "A) 3.64 × 10⁻¹⁹ Joules (2.28 eV)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 10 Joules",
            "correct": false
          }
        ],
        "solution": [
          "E = 6.626e-34 · 5.5e14 = 3.644e-19 J = 2.275 eV."
        ]
      }
    ]
  },
  {
    "id": "quantum-03",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "3. de Broglie Matter Waves (λ = h/p)",
    "topic": "Wave Mechanics",
    "summary": "Every moving particle with momentum p has an associated wave nature.",
    "scenario": "Why heavy baseballs don't exhibit visible diffraction while light electrons do.",
    "intuition": "Louis de Broglie proposed that matter has wave properties: λ = h / p = h / (mv). Fast electrons have picometer wavelengths, enabling atomic-resolution electron microscopy.",
    "notation": [
      {
        "sym": "λ",
        "name": "de Broglie Wavelength",
        "meaning": "λ = h / p"
      }
    ],
    "formulas": [
      {
        "label": "de Broglie Wavelength Formula",
        "math": "\\lambda = \\frac{h}{p} = \\frac{h}{m · v}",
        "desc": "Matter wave relationship"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_particle_energy",
        "label": "Electron Energy",
        "min": 1,
        "max": 5,
        "step": 0.1,
        "val": 3.5,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q3-p1",
        "title": "Problem 1: Wavelength vs Velocity",
        "statement": "As a particle accelerates to higher velocity, what happens to its de Broglie wavelength?",
        "options": [
          {
            "id": "a",
            "label": "A) Wavelength shrinks (λ = h / mv)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Wavelength expands",
            "correct": false
          }
        ],
        "solution": [
          "Because velocity is in the denominator, faster momentum creates shorter wavelengths."
        ]
      }
    ]
  },
  {
    "id": "quantum-04",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "4. Electron Microscopy: Picometer Resolution Limits",
    "topic": "Atomic Imaging",
    "summary": "Using high-speed electrons with picometer wavelengths to image individual atoms.",
    "scenario": "Inspecting sub-3nm semiconductor transistors in computer chip foundries.",
    "intuition": "The Abbe diffraction resolution limit is proportional to wavelength. A 100 keV electron has wavelength λ ≈ 3.7 picometers (~100,000× smaller than green light), resolving atomic crystal lattices.",
    "notation": [
      {
        "sym": "d_{min}",
        "name": "Resolution Limit",
        "meaning": "Smallest resolvable detail: ~λ / 2"
      }
    ],
    "formulas": [
      {
        "label": "Diffraction Resolution Limit",
        "math": "d_{min} \\approx \\frac{\\lambda}{2 · NA}",
        "desc": "Proportional to wavelength"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_particle_energy",
        "label": "Beam Energy (eV)",
        "min": 1,
        "max": 5,
        "step": 0.2,
        "val": 3.8,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q4-p1",
        "title": "Problem 1: Why Electron Microscopes Win",
        "statement": "Why can an electron microscope resolve individual atoms while optical microscopes cannot?",
        "options": [
          {
            "id": "a",
            "label": "A) 100 keV electrons have wavelengths ~100,000× smaller than visible photons",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Electrons are transparent",
            "correct": false
          }
        ],
        "solution": [
          "Diffraction resolution is limited by wavelength; electron wavelengths are in picometers."
        ]
      }
    ]
  },
  {
    "id": "quantum-05",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "5. Heisenberg Uncertainty Principle (Δx · Δp >= ħ/2)",
    "topic": "Quantum Limits",
    "summary": "You cannot simultaneously know both position and momentum with arbitrary precision.",
    "scenario": "Why atomic electrons do not spiral into the positive nucleus and collapse the atom.",
    "intuition": "Confining a particle to a tiny spatial region Δx forces an unavoidable spread in momentum Δp >= ħ / (2 Δx). Zero-point motion prevents atomic collapse.",
    "notation": [
      {
        "sym": "ħ",
        "name": "Reduced Planck Constant",
        "meaning": "ħ = h / 2π = 1.055 × 10⁻³⁴ J·s"
      }
    ],
    "formulas": [
      {
        "label": "Heisenberg Uncertainty Principle",
        "math": "\\Delta x · \\Delta p \\ge \\frac{\\hbar}{2}",
        "desc": "Fundamental quantum trade-off"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_barrier_width",
        "label": "Confinement Width (nm)",
        "min": 0.5,
        "max": 4.0,
        "step": 0.1,
        "val": 1.5,
        "unit": "nm"
      }
    ],
    "problems": [
      {
        "id": "q5-p1",
        "title": "Problem 1: Confining an Electron",
        "statement": "If an electron is squeezed into a tiny 0.1 nm space, what happens to its momentum uncertainty?",
        "options": [
          {
            "id": "a",
            "label": "A) Momentum uncertainty must be large, creating high zero-point kinetic energy",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Momentum drops to zero",
            "correct": false
          }
        ],
        "solution": [
          "Confinement in space (tiny Δx) forces a high spread in momentum (large Δp)."
        ]
      }
    ]
  },
  {
    "id": "quantum-06",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "6. Schrödinger's Wave Equation & Probability Density",
    "topic": "Wavefunctions",
    "summary": "The fundamental dynamic equation governing quantum states over time.",
    "scenario": "Calculating electron orbital shapes (s, p, d, f) in chemistry and semiconductor physics.",
    "intuition": "The complex wavefunction Ψ(x,t) satisfies iħ (∂Ψ/∂t) = Ĥ Ψ. Max Born proved that |Ψ(x)|² represents the probability density of finding the particle at that location.",
    "notation": [
      {
        "sym": "|Ψ|²",
        "name": "Probability Density",
        "meaning": "Probability per unit volume"
      }
    ],
    "formulas": [
      {
        "label": "Time-Dependent Schrödinger Eq",
        "math": "i\\hbar · \\frac{\\partial \\Psi}{\\partial t} = \\hat{H} · \\Psi",
        "desc": "Quantum state evolution"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_particle_energy",
        "label": "Energy E (eV)",
        "min": 1,
        "max": 5,
        "step": 0.1,
        "val": 3.5,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q6-p1",
        "title": "Problem 1: Meaning of |Ψ|²",
        "statement": "What does |Ψ(x)|² physically represent in quantum mechanics?",
        "options": [
          {
            "id": "a",
            "label": "A) The probability density of finding the particle at position x",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Electric charge in Coulombs",
            "correct": false
          }
        ],
        "solution": [
          "Max Born's statistical interpretation: square magnitude of wavefunction gives probability density."
        ]
      }
    ]
  },
  {
    "id": "quantum-07",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "7. Quantum Tunneling Through Potential Barriers",
    "topic": "Wave Penetration",
    "summary": "Particles teleporting through energy barriers higher than their kinetic energy.",
    "scenario": "Nuclear fusion inside the Sun powering all life on Earth via proton tunneling.",
    "intuition": "When a wavefunction strikes a potential energy barrier higher than its energy (V_0 > E), it does not bounce back instantly; it decays exponentially inside: T ≈ exp(-2α a).",
    "notation": [
      {
        "sym": "T",
        "name": "Tunneling Probability",
        "meaning": "Transmission coefficient (0 to 1)"
      }
    ],
    "formulas": [
      {
        "label": "Tunneling Transmission Probability",
        "math": "T \\approx \\exp\\left(-2 · a · \\sqrt{\\frac{2m(V_0 - E)}{\\hbar^2}}\\right)",
        "desc": "Exponential decay with barrier width a"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_barrier_width",
        "label": "Barrier Width a (nm)",
        "min": 0.5,
        "max": 4.0,
        "step": 0.1,
        "val": 1.8,
        "unit": "nm"
      },
      {
        "id": "q_barrier_height",
        "label": "Barrier Height V0 (eV)",
        "min": 2,
        "max": 8,
        "step": 0.2,
        "val": 5.0,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q7-p1",
        "title": "Problem 1: Doubling Barrier Width",
        "statement": "What happens to tunneling probability T when barrier width 'a' is doubled?",
        "options": [
          {
            "id": "a",
            "label": "A) Tunneling probability drops exponentially by orders of magnitude",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Drops by 50%",
            "correct": false
          }
        ],
        "solution": [
          "T ≈ exp(-2α a). Because 'a' is in the exponent, doubling width crushes tunneling exponentially."
        ]
      }
    ]
  },
  {
    "id": "quantum-08",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "8. Flash Memory & Fowler-Nordheim Tunneling",
    "topic": "Nanoscale Storage",
    "summary": "How solid-state drives store terabytes of data without moving parts.",
    "scenario": "Injecting electrons across an 8nm oxide barrier into a floating gate to store bits 0 and 1.",
    "intuition": "Applying a high programming voltage (~15V) bends the triangular energy barrier, allowing electrons to tunnel into the floating gate. At 0V read bias, the barrier is wide enough to trap charge for 10 years.",
    "notation": [
      {
        "sym": "V_{pgm}",
        "name": "Programming Voltage",
        "meaning": "High write bias (~15–20V)"
      }
    ],
    "formulas": [
      {
        "label": "Fowler-Nordheim Current",
        "math": "J_{FN} = A · E_{ox}^2 · e^{-\\frac{B}{E_{ox}}}",
        "desc": "Field-emission tunneling current density"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_barrier_width",
        "label": "Oxide Width (nm)",
        "min": 0.5,
        "max": 3.0,
        "step": 0.1,
        "val": 1.2,
        "unit": "nm"
      }
    ],
    "problems": [
      {
        "id": "q8-p1",
        "title": "Problem 1: 10-Year Data Retention",
        "statement": "In SSD flash cells, how are trapped electrons kept from leaking away for 10 years?",
        "options": [
          {
            "id": "a",
            "label": "A) At 0V bias, the barrier is thick enough that room-temp tunneling is essentially zero",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Continuous battery power is required",
            "correct": false
          }
        ],
        "solution": [
          "At 0V read bias, the barrier is wide enough that tunneling probability is negligible, preserving data without power."
        ]
      }
    ]
  },
  {
    "id": "quantum-09",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "9. Semiconductor Band Theory: Valence vs Conduction",
    "topic": "Solid State Physics",
    "summary": "Insulators, metals, and semiconductors separated by energy bandgaps.",
    "scenario": "Why pure silicon is an insulator at 0 Kelvin and becomes conductive when doped with phosphorus or boron.",
    "intuition": "Electrons reside in the Valence Band. Conduction occurs when electrons jump across the Energy Bandgap E_g into the Conduction Band. Silicon has E_g = 1.12 eV.",
    "notation": [
      {
        "sym": "E_g",
        "name": "Energy Bandgap",
        "meaning": "Energy gap between valence and conduction (eV)"
      }
    ],
    "formulas": [
      {
        "label": "Intrinsic Carrier Density",
        "math": "n_i \\propto T^{3/2} · e^{-\\frac{E_g}{2kT}}",
        "desc": "Exponential thermal carrier excitation"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_particle_energy",
        "label": "Energy Level",
        "min": 0.5,
        "max": 4.5,
        "step": 0.1,
        "val": 3.2,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q9-p1",
        "title": "Problem 1: Silicon Bandgap",
        "statement": "What is the energy bandgap of silicon at room temperature?",
        "options": [
          {
            "id": "a",
            "label": "A) 1.12 eV",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 10.5 eV",
            "correct": false
          }
        ],
        "solution": [
          "Silicon has an indirect bandgap of ~1.12 eV, making it ideal for room-temperature electronic switches."
        ]
      }
    ]
  },
  {
    "id": "quantum-10",
    "trackId": "quantum",
    "trackTitle": "Quantum Theory & Nanotechnology",
    "trackIcon": "⚛️",
    "title": "10. LEDs & Photovoltaics: Bandgap Engineering",
    "topic": "Optoelectronics",
    "summary": "Converting electrons directly into specific colors of light: E_g = hc/λ.",
    "scenario": "Blue Gallium Nitride (GaN) LEDs winning the 2014 Nobel Prize in Physics and enabling modern white LED lighting.",
    "intuition": "When an electron falls from the conduction band into a valence hole, it emits a single photon of energy E = E_g. Tuning the alloy ratio (e.g. InGaN) changes the color from red to blue.",
    "notation": [
      {
        "sym": "E_g = hc/λ",
        "name": "LED Emission Law",
        "meaning": "Photon wavelength set by bandgap"
      }
    ],
    "formulas": [
      {
        "label": "LED Wavelength Relation",
        "math": "\\lambda = \\frac{h · c}{E_g} \\approx \\frac{1240 \\text{ eV}\\cdot\\text{nm}}{E_g}",
        "desc": "Direct bandgap light emission"
      }
    ],
    "simType": "quantum_barrier",
    "controls": [
      {
        "id": "q_particle_energy",
        "label": "Bandgap E_g (eV)",
        "min": 1.2,
        "max": 3.5,
        "step": 0.1,
        "val": 1.9,
        "unit": "eV"
      }
    ],
    "problems": [
      {
        "id": "q10-p1",
        "title": "Problem 1: Sizing Red LED Bandgap",
        "statement": "A red LED emits light at λ = 650 nm. What semiconductor bandgap E_g is required?",
        "options": [
          {
            "id": "a",
            "label": "A) 1.91 eV (1240 / 650)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 0.50 eV",
            "correct": false
          }
        ],
        "solution": [
          "E_g = 1240 / 650 nm = 1.908 eV ≈ 1.91 eV."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-01",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "1. Degrees of Freedom (Mobility) & Grübler's Criterion",
    "topic": "Mobility Analysis",
    "summary": "M = 3(N-1) - 2j_1 - j_2: mathematically predicting if a mechanism moves or locks up.",
    "scenario": "Robotic arm design ensuring each servo motor controls exactly 1 independent degree of freedom.",
    "intuition": "Grübler's formula calculates the independent inputs needed to uniquely position every link. A standard 4-bar has N = 4 links and j_1 = 4 revolute pin joints: M = 3(3) - 2(4) = 1 DOF.",
    "notation": [
      {
        "sym": "M",
        "name": "Mobility (DOF)",
        "meaning": "Degrees of freedom"
      },
      {
        "sym": "N",
        "name": "Number of Links",
        "meaning": "Rigid bodies including ground"
      },
      {
        "sym": "j_1",
        "name": "1-DOF Joints",
        "meaning": "Pins and sliders that remove 2 DOF"
      }
    ],
    "formulas": [
      {
        "label": "Grübler-Kutzbach Formula (2D)",
        "math": "M = 3 · (N - 1) - 2 · j_1 - j_2",
        "desc": "Planar mechanism mobility"
      }
    ],
    "simType": "fourbar_linkage",
    "controls": [
      {
        "id": "fb_crank_a",
        "label": "Crank a",
        "min": 20,
        "max": 80,
        "step": 2,
        "val": 40,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m1-p1",
        "title": "Problem 1: Calculating 4-Bar Mobility",
        "statement": "A mechanism has N = 4 links and j_1 = 4 pin joints. What is its mobility M?",
        "options": [
          {
            "id": "a",
            "label": "A) M = 1 DOF (One motor controls the full motion)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) M = 0 (Rigid locked truss)",
            "correct": false
          }
        ],
        "solution": [
          "M = 3(4 - 1) - 2(4) = 9 - 8 = 1 DOF."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-02",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "2. Planar Kinematic Pairs: Lower vs Higher Joints",
    "topic": "Joint Mechanics",
    "summary": "Pin hinges and sliding blocks (lower pairs) vs rolling cams and gear teeth (higher pairs).",
    "scenario": "Selecting durable revolute pin bushings that withstand 100,000 hours of heavy construction excavator abuse.",
    "intuition": "Lower pairs contact across surface areas (pins, sliding pistons), distributing mechanical contact pressure. Higher pairs contact along lines or points (cam lobes, meshing gears), creating intense Hertzian contact stress.",
    "notation": [
      {
        "sym": "j_1",
        "name": "Lower Pair",
        "meaning": "Area contact, removes 2 DOF"
      },
      {
        "sym": "j_2",
        "name": "Higher Pair",
        "meaning": "Point/line contact, removes 1 DOF"
      }
    ],
    "formulas": [
      {
        "label": "Joint Constraint Balance",
        "math": "\\Delta \\text{DOF} = -2 · j_1 - 1 · j_2",
        "desc": "Degrees of freedom removed by kinematic pairs"
      }
    ],
    "simType": "fourbar_linkage",
    "controls": [
      {
        "id": "fb_coupler_b",
        "label": "Coupler b",
        "min": 60,
        "max": 180,
        "step": 5,
        "val": 120,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m2-p1",
        "title": "Problem 1: Revolute Pin Joint Constraint",
        "statement": "How many degrees of freedom does a standard pin hinge remove in 2D?",
        "options": [
          {
            "id": "a",
            "label": "A) Removes 2 DOF (allows only rotation, prevents X and Y translation)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Removes 1 DOF",
            "correct": false
          }
        ],
        "solution": [
          "A pin joint prevents X and Y translation, leaving only 1 rotational DOF."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-03",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "3. The Four-Bar Linkage: Anatomy & Inversions",
    "topic": "Four-Bar Basics",
    "summary": "Four rigid metal bars pinned together creating diverse motion trajectories.",
    "scenario": "Automobile hood hinge linkages that lift and slide forward simultaneously to clear windshield wipers.",
    "intuition": "The 4 links are: Ground (fixed base), Crank (input), Rocker (output), and Coupler (connecting floating link). Grounding different links creates 4 kinematic inversions.",
    "notation": [
      {
        "sym": "s, l, p, q",
        "name": "Link Lengths",
        "meaning": "s = shortest, l = longest, p & q = intermediate"
      }
    ],
    "formulas": [
      {
        "label": "Four-Bar Loop Closure",
        "math": "\\mathbf{r}_1 + \\mathbf{r}_2 + \\mathbf{r}_3 + \\mathbf{r}_4 = 0",
        "desc": "Vector loop equation"
      }
    ],
    "simType": "fourbar_linkage",
    "controls": [
      {
        "id": "fb_crank_a",
        "label": "Crank a",
        "min": 20,
        "max": 70,
        "step": 2,
        "val": 40,
        "unit": "mm"
      },
      {
        "id": "fb_ground_d",
        "label": "Ground d",
        "min": 80,
        "max": 200,
        "step": 5,
        "val": 140,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m3-p1",
        "title": "Problem 1: Identifying the Coupler Link",
        "statement": "In a four-bar linkage, which link is the 'Coupler'?",
        "options": [
          {
            "id": "a",
            "label": "A) The floating link opposite the fixed ground base connecting input and output",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) The motor shaft",
            "correct": false
          }
        ],
        "solution": [
          "The coupler floats between the crank and rocker, tracing complex coupler curves."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-04",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "4. Grashof's Theorem: s + l <= p + q",
    "topic": "Continuous Rotation",
    "summary": "Predicting whether any link can spin a full 360° without jamming.",
    "scenario": "Windshield wiper linkages converting continuous motor spinning into smooth back-and-forth wiping arcs.",
    "intuition": "If the sum of the shortest link 's' and longest link 'l' is less than or equal to the sum of the other two links (s + l <= p + q), at least one link can rotate 360° continuously (Grashof Class I).",
    "notation": [
      {
        "sym": "s + l <= p + q",
        "name": "Grashof Criterion",
        "meaning": "Inequality guaranteeing full rotatability"
      }
    ],
    "formulas": [
      {
        "label": "Grashof Inequality",
        "math": "s + l \\le p + q",
        "desc": "Class I allows continuous 360° rotation"
      }
    ],
    "simType": "fourbar_linkage",
    "controls": [
      {
        "id": "fb_crank_a",
        "label": "Shortest s (mm)",
        "min": 20,
        "max": 60,
        "step": 2,
        "val": 35,
        "unit": "mm"
      },
      {
        "id": "fb_ground_d",
        "label": "Longest l (mm)",
        "min": 80,
        "max": 200,
        "step": 5,
        "val": 140,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m4-p1",
        "title": "Problem 1: Testing Grashof Criterion",
        "statement": "Links are: s = 30mm, l = 100mm, p = 60mm, q = 80mm. Is it Grashof?",
        "options": [
          {
            "id": "a",
            "label": "A) Yes (30 + 100 = 130 <= 60 + 80 = 140; continuous rotation allowed)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) No, it jams",
            "correct": false
          }
        ],
        "solution": [
          "s + l = 130 <= p + q = 140. Grashof Class I."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-05",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "5. Transmission Angle & Mechanical Advantage",
    "topic": "Force Transmission",
    "summary": "Why transmission angle must stay between 45° and 135° to prevent jamming.",
    "scenario": "Vise-grip locking pliers multiplying hand grip force by 20× near toggle singularity.",
    "intuition": "The transmission angle μ between coupler and output rocker dictates force efficiency. If μ drops below 40°, pin friction causes severe binding. Near 180°, mechanical advantage approaches infinity (toggle mechanism).",
    "notation": [
      {
        "sym": "μ",
        "name": "Transmission Angle",
        "meaning": "Angle between coupler and rocker (target 90°)"
      },
      {
        "sym": "MA",
        "name": "Mechanical Advantage",
        "meaning": "F_out / F_in"
      }
    ],
    "formulas": [
      {
        "label": "Mechanical Advantage",
        "math": "MA = \\frac{F_{out}}{F_{in}} = \\frac{\\tau_{out} · \\omega_{in}}{\\tau_{in} · \\omega_{out}}",
        "desc": "Inversely proportional to velocity ratio"
      }
    ],
    "simType": "fourbar_linkage",
    "controls": [
      {
        "id": "fb_rocker_c",
        "label": "Rocker c",
        "min": 50,
        "max": 160,
        "step": 5,
        "val": 90,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m5-p1",
        "title": "Problem 1: Toggle Force Multiplication",
        "statement": "What happens to mechanical advantage as a toggle mechanism approaches a straight 180° line?",
        "options": [
          {
            "id": "a",
            "label": "A) Mechanical advantage approaches infinity!",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Drops to zero",
            "correct": false
          }
        ],
        "solution": [
          "Near 180°, output velocity approaches zero, so output force approaches infinity!"
        ]
      }
    ]
  },
  {
    "id": "mechanisms-06",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "6. Slider-Crank Kinematics: Piston Stroke (S = 2r)",
    "topic": "Piston Engines",
    "summary": "Converting rotary crankshaft motion into reciprocating linear piston motion.",
    "scenario": "Internal combustion car engines and pneumatic air compressors.",
    "intuition": "A rotating crank of radius r drives a connecting rod of length L. Piston travel between Top Dead Center (TDC) and Bottom Dead Center (BDC) is exactly Stroke S = 2 · r.",
    "notation": [
      {
        "sym": "r",
        "name": "Crank Radius",
        "meaning": "Half the piston stroke (mm)"
      },
      {
        "sym": "S",
        "name": "Total Stroke",
        "meaning": "S = 2 · r (mm)"
      }
    ],
    "formulas": [
      {
        "label": "Piston Stroke Formula",
        "math": "S = 2 · r",
        "desc": "Distance between TDC and BDC"
      }
    ],
    "simType": "planetary_slider",
    "controls": [
      {
        "id": "pl_crank_r",
        "label": "Crank Radius r",
        "min": 20,
        "max": 70,
        "step": 2,
        "val": 42,
        "unit": "mm"
      },
      {
        "id": "pl_rod_l",
        "label": "Rod Length L",
        "min": 100,
        "max": 220,
        "step": 5,
        "val": 140,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m6-p1",
        "title": "Problem 1: Calculating Engine Stroke",
        "statement": "An engine crankshaft has a crank radius of r = 42 mm. What is the piston stroke S?",
        "options": [
          {
            "id": "a",
            "label": "A) S = 84 mm (TDC to BDC)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) S = 42 mm",
            "correct": false
          }
        ],
        "solution": [
          "Stroke S = 2 · r = 2 · 42 = 84 mm."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-07",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "7. Connecting Rod Obliquity & Secondary Inertial Balancing",
    "topic": "Engine Dynamics",
    "summary": "Why pistons accelerate faster near TDC than near BDC, creating secondary shake.",
    "scenario": "Inline 4-cylinder engines requiring twin counter-rotating balance shafts spinning at 2× engine RPM.",
    "intuition": "Because the connecting rod tilts sideways (obliquity), piston motion is non-sinusoidal: x(θ) ≈ r(1 - cos θ) + (r²/4L)(1 - cos 2θ). The 2θ term creates an uncancelled secondary vertical shake in 4-cylinder engines.",
    "notation": [
      {
        "sym": "λ = r/L",
        "name": "Rod-to-Crank Ratio",
        "meaning": "Typically 0.25 to 0.35 in engines"
      }
    ],
    "formulas": [
      {
        "label": "Piston Acceleration",
        "math": "a(\\theta) \\approx r · \\omega^2 · \\left(\\cos\\theta + \\frac{r}{L} · \\cos 2\\theta\\right)",
        "desc": "Primary and secondary acceleration components"
      }
    ],
    "simType": "planetary_slider",
    "controls": [
      {
        "id": "pl_crank_r",
        "label": "Crank Radius r",
        "min": 20,
        "max": 60,
        "step": 2,
        "val": 45,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m7-p1",
        "title": "Problem 1: Secondary Shake in Engines",
        "statement": "Why do 4-cylinder car engines suffer from secondary vertical vibration?",
        "options": [
          {
            "id": "a",
            "label": "A) The connecting rod angle causes pistons to accelerate faster near TDC than near BDC",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Spark plugs fire unevenly",
            "correct": false
          }
        ],
        "solution": [
          "Rod obliquity creates a secondary harmonic (cos 2θ) that causes a vertical shake at 2× engine speed."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-08",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "8. Cam & Follower Design: Eliminating Jerk",
    "topic": "Cam Profiles",
    "summary": "Why linear cam ramps slam and break, and why cycloidal profiles run smoothly.",
    "scenario": "High-RPM racing valve trains opening and closing valves 8,000 times per minute without valve float or bouncing.",
    "intuition": "Displacement, Velocity, Acceleration, and Jerk (SVAJ diagrams). Simple triangular or circular cams produce infinite spikes in jerk (da/dt), causing destructive pounding. Cycloidal cams ensure continuous acceleration with zero infinite jerk.",
    "notation": [
      {
        "sym": "j = da/dt",
        "name": "Jerk",
        "meaning": "Time rate of change of acceleration (m/s³)"
      }
    ],
    "formulas": [
      {
        "label": "Cycloidal Cam Lift",
        "math": "s(\\theta) = h · \\left[\\frac{\\theta}{\\beta} - \\frac{1}{2\\pi} · \\sin\\left(\\frac{2\\pi\\theta}{\\beta}\\right)\\right]",
        "desc": "Zero jerk at boundary transitions"
      }
    ],
    "simType": "planetary_slider",
    "controls": [
      {
        "id": "pl_crank_r",
        "label": "Crank Lift",
        "min": 20,
        "max": 60,
        "step": 2,
        "val": 35,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "m8-p1",
        "title": "Problem 1: Physical Meaning of Jerk",
        "statement": "In cam profile design, what does 'Jerk' physically measure?",
        "options": [
          {
            "id": "a",
            "label": "A) The time derivative of acceleration (da/dt), causing destructive impact shocks",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Maximum spring force",
            "correct": false
          }
        ],
        "solution": [
          "Jerk is the rate of change of acceleration; infinite jerk causes catastrophic mechanical pounding."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-09",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "9. Spur Gears: Pitch Circles, Module & Gear Ratios",
    "topic": "Gears Basics",
    "summary": "Pitch diameter, module m = d/N, pressure angle, and gear reduction ratios.",
    "scenario": "Industrial conveyor motor gearboxes trading high rotational speed for massive pulling torque.",
    "intuition": "Gears transmit rotation without slipping. The speed ratio is inversely proportional to tooth counts: ω_in / ω_out = N_gear / N_pinion. Torque multiplies by the exact same ratio.",
    "notation": [
      {
        "sym": "m = d/N",
        "name": "Gear Module",
        "meaning": "Pitch diameter divided by teeth (mm)"
      },
      {
        "sym": "N",
        "name": "Tooth Count",
        "meaning": "Number of gear teeth"
      }
    ],
    "formulas": [
      {
        "label": "Gear Speed & Torque Ratio",
        "math": "\\text{Ratio} = \\frac{\\omega_1}{\\omega_2} = \\frac{N_2}{N_1} = \\frac{\\tau_2}{\\tau_1}",
        "desc": "Conservation of mechanical power"
      }
    ],
    "simType": "planetary_slider",
    "controls": [
      {
        "id": "pl_sun_teeth",
        "label": "Pinion N1",
        "min": 12,
        "max": 30,
        "step": 1,
        "val": 15,
        "unit": "teeth"
      },
      {
        "id": "pl_ring_teeth",
        "label": "Gear N2",
        "min": 30,
        "max": 120,
        "step": 2,
        "val": 60,
        "unit": "teeth"
      }
    ],
    "problems": [
      {
        "id": "m9-p1",
        "title": "Problem 1: Gearbox Speed Reduction",
        "statement": "A 15-tooth pinion drives a 60-tooth gear. What is the gear ratio and speed reduction?",
        "options": [
          {
            "id": "a",
            "label": "A) Ratio 4:1 (Speed drops to 1/4, torque quadruples)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Ratio 2:1",
            "correct": false
          }
        ],
        "solution": [
          "Ratio = N_gear / N_pinion = 60 / 15 = 4.0:1."
        ]
      }
    ]
  },
  {
    "id": "mechanisms-10",
    "trackId": "mechanisms",
    "trackTitle": "Mechanisms, Kinematics & Linkages",
    "trackIcon": "⚙️",
    "title": "10. Planetary (Epicyclic) Gearboxes & Willis Speed Equation",
    "topic": "Epicyclic Transmissions",
    "summary": "Sun, planets, carrier, and ring gear speed relationships.",
    "scenario": "Automatic car transmissions and hybrid vehicle power-split drives (Toyota Prius).",
    "intuition": "A planetary set has 4 coaxial components: Sun (s), Planets (p), Carrier (c), and Ring (r). Governed by Willis equation: (ω_s - ω_c)/(ω_r - ω_c) = -N_r/N_s. Holding the ring gear fixed yields huge compact reduction: 1 + N_r/N_s.",
    "notation": [
      {
        "sym": "N_s, N_r",
        "name": "Sun & Ring Teeth",
        "meaning": "Must satisfy N_r = N_s + 2 N_p"
      }
    ],
    "formulas": [
      {
        "label": "Planetary Willis Ratio (Ring Fixed)",
        "math": "\\text{Ratio} = \\frac{\\omega_s}{\\omega_c} = 1 + \\frac{N_r}{N_s}",
        "desc": "Carrier output reduction ratio"
      }
    ],
    "simType": "planetary_slider",
    "controls": [
      {
        "id": "pl_sun_teeth",
        "label": "Sun Teeth N_s",
        "min": 12,
        "max": 36,
        "step": 2,
        "val": 25,
        "unit": "teeth"
      },
      {
        "id": "pl_ring_teeth",
        "label": "Ring Teeth N_r",
        "min": 48,
        "max": 120,
        "step": 4,
        "val": 75,
        "unit": "teeth"
      }
    ],
    "problems": [
      {
        "id": "m10-p1",
        "title": "Problem 1: Planetary Reduction Ratio",
        "statement": "With ring fixed (N_r = 75) and sun driven (N_s = 25), what is carrier reduction ratio?",
        "options": [
          {
            "id": "a",
            "label": "A) 4:1 reduction (1 + 75/25 = 4)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 3:1 reduction",
            "correct": false
          }
        ],
        "solution": [
          "Ratio = 1 + N_r / N_s = 1 + (75 / 25) = 1 + 3 = 4:1."
        ]
      }
    ]
  },
  {
    "id": "vehicle-01",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "1. Longitudinal Traction Limits & Friction Circle",
    "topic": "Tire Mechanics",
    "summary": "Why tires can brake, corner, or accelerate, but cannot do 100% of both simultaneously.",
    "scenario": "ABS braking systems keeping tires right at peak slip ratio (~12%) for shortest stopping distance.",
    "intuition": "Tire grip is limited by Coulomb friction F_max = μ F_z. In combined maneuvers, the vector sum of longitudinal force F_x and lateral cornering force F_y cannot exceed the friction circle: F_x² + F_y² <= (μ F_z)².",
    "notation": [
      {
        "sym": "μ",
        "name": "Friction Coefficient",
        "meaning": "Tire-road grip factor (~1.0 for street, ~1.6 for racing slicks)"
      },
      {
        "sym": "F_z",
        "name": "Vertical Normal Load",
        "meaning": "Downward tire contact load (N)"
      }
    ],
    "formulas": [
      {
        "label": "Tire Friction Circle",
        "math": "F_x^2 + F_y^2 \\le (\\mu · F_z)^2",
        "desc": "Vector limit of tire traction"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_accel",
        "label": "Braking Accel (g)",
        "min": -1.0,
        "max": 1.0,
        "step": 0.05,
        "val": -0.6,
        "unit": "g"
      }
    ],
    "problems": [
      {
        "id": "v1-p1",
        "title": "Problem 1: Remaining Cornering Grip Under Braking",
        "statement": "If a tire uses 90% of its available traction for hard braking, what percentage is left for cornering?",
        "options": [
          {
            "id": "a",
            "label": "A) 43.6% (√(1 - 0.90²) = 0.436)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 10%",
            "correct": false
          }
        ],
        "solution": [
          "Friction circle: (0.90)² + (F_y)² = 1.0 => F_y = √(1 - 0.81) = √0.19 = 0.436 = 43.6%."
        ]
      }
    ]
  },
  {
    "id": "vehicle-02",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "2. Dynamic Weight Transfer Under Braking (ΔW = m·a·h/L)",
    "topic": "Braking Dynamics",
    "summary": "Why sports cars dive under braking and why front brakes do 70% of the stopping work.",
    "scenario": "Brake bias proportioning valves preventing premature rear tire lockup and catastrophic spin-outs.",
    "intuition": "Deceleration a_x creates an inertial moment about the vehicle CG. This transfers vertical load from rear axle to front axle: ΔW = (m a_x h) / L. A lower CG height h minimizes weight transfer.",
    "notation": [
      {
        "sym": "ΔW",
        "name": "Dynamic Weight Transfer",
        "meaning": "Load transferred between axles (N)"
      },
      {
        "sym": "h",
        "name": "CG Height",
        "meaning": "Height of center of gravity above ground (m)"
      },
      {
        "sym": "L",
        "name": "Wheelbase",
        "meaning": "Axle-to-axle distance (m)"
      }
    ],
    "formulas": [
      {
        "label": "Longitudinal Weight Transfer Formula",
        "math": "\\Delta W = \\frac{m · a_x · h}{L}",
        "desc": "Transfers to front under braking"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_accel",
        "label": "Braking (g)",
        "min": -1.0,
        "max": 0,
        "step": 0.05,
        "val": -0.8,
        "unit": "g"
      },
      {
        "id": "veh_cg_h",
        "label": "CG Height h (m)",
        "min": 0.3,
        "max": 0.8,
        "step": 0.05,
        "val": 0.5,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "v2-p1",
        "title": "Problem 1: Front Axle Weight Transfer",
        "statement": "A 1,400 kg car with L = 2.6m and h = 0.5m brakes at 0.8g (7.85 m/s²). What load transfers to the front?",
        "options": [
          {
            "id": "a",
            "label": "A) ΔW = 2,113 Newtons",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 500 Newtons",
            "correct": false
          }
        ],
        "solution": [
          "ΔW = (1400 · 0.8 · 9.81 · 0.5) / 2.6 = 2,112.9 N."
        ]
      }
    ]
  },
  {
    "id": "vehicle-03",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "3. Centripetal Acceleration & Lateral Grip",
    "topic": "Cornering Physics",
    "summary": "a_lat = v² / R: why doubling cornering speed quadruples required tire grip.",
    "scenario": "Highway exit ramps banked at steep angles to prevent high-center-of-gravity trucks from toppling over.",
    "intuition": "Cornering requires centripetal acceleration a_lat = v² / R directed toward the turn center. Because velocity is squared, rounding a curve at 100 km/h requires 4× more lateral tire force than at 50 km/h.",
    "notation": [
      {
        "sym": "a_{lat}",
        "name": "Lateral Acceleration",
        "meaning": "a = v² / R in m/s² or g's"
      }
    ],
    "formulas": [
      {
        "label": "Centripetal Acceleration",
        "math": "a_{lat} = \\frac{v^2}{R}",
        "desc": "Inversely proportional to turn radius R"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_steer_ang",
        "label": "Steer Angle (°)",
        "min": 0,
        "max": 20,
        "step": 1,
        "val": 8,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "v3-p1",
        "title": "Problem 1: Calculating Cornering G's",
        "statement": "A car rounds a 50m radius curve at 20 m/s (72 km/h). What lateral acceleration does it pull?",
        "options": [
          {
            "id": "a",
            "label": "A) 8.0 m/s² (0.82 g)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 2.0 m/s²",
            "correct": false
          }
        ],
        "solution": [
          "a = (20)² / 50 = 400 / 50 = 8.0 m/s² = 0.816 g."
        ]
      }
    ]
  },
  {
    "id": "vehicle-04",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "4. Tire Slip Angle (α) & Cornering Stiffness (C_α)",
    "topic": "Tire Deformation",
    "summary": "Tires do not steer like train wheels; rubber must deform to produce lateral force.",
    "scenario": "Racing slicks producing peak grip at 6° slip angle vs passenger tires at 10°.",
    "intuition": "The tire slip angle α is the angular difference between wheel heading and actual tire travel direction. At modest angles, lateral cornering force is linear: F_y = C_α · α.",
    "notation": [
      {
        "sym": "α",
        "name": "Slip Angle",
        "meaning": "Deformation angle in degrees"
      },
      {
        "sym": "C_α",
        "name": "Cornering Stiffness",
        "meaning": "Slope dF_y / dα (N/deg)"
      }
    ],
    "formulas": [
      {
        "label": "Linear Cornering Force",
        "math": "F_y = C_\\alpha · \\alpha",
        "desc": "Valid up to peak tire grip (~6° to 10°)"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_steer_ang",
        "label": "Slip Angle α (°)",
        "min": 0,
        "max": 12,
        "step": 0.5,
        "val": 3,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "v4-p1",
        "title": "Problem 1: Cornering Force at 3° Slip",
        "statement": "A tire has cornering stiffness C_α = 1,200 N/deg. How much lateral force does it produce at 3° slip?",
        "options": [
          {
            "id": "a",
            "label": "A) 3,600 Newtons (F_y = C_α · α)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 400 Newtons",
            "correct": false
          }
        ],
        "solution": [
          "F_y = 1200 · 3 = 3,600 N."
        ]
      }
    ]
  },
  {
    "id": "vehicle-05",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "5. Bicycle Model & The Understeer Gradient (K_us)",
    "topic": "Handling Theory",
    "summary": "Predicting whether front or rear tires run out of grip first in steady-state turns.",
    "scenario": "Passenger car safety standards mandating mild understeer so ordinary drivers don't spin out.",
    "intuition": "The bicycle model collapses 4 wheels into single front and rear tires. Understeer gradient K_us = (W_f / C_αf) - (W_r / C_αr). If K_us > 0, the car understeers (front pushes wide); if K_us < 0, it oversteers.",
    "notation": [
      {
        "sym": "K_{us}",
        "name": "Understeer Gradient",
        "meaning": "Rate of steering increase per g (deg/g)"
      }
    ],
    "formulas": [
      {
        "label": "Steering Angle Equation",
        "math": "\\delta = \\frac{L}{R} + K_{us} · a_y",
        "desc": "Kinematic Ackerman angle plus dynamic understeer correction"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_steer_ang",
        "label": "Steer Angle",
        "min": -15,
        "max": 15,
        "step": 1,
        "val": 6,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "v5-p1",
        "title": "Problem 1: Identifying Understeer Behavior",
        "statement": "If a car requires more steering angle as speed increases in a constant radius turn, it is:",
        "options": [
          {
            "id": "a",
            "label": "A) Understeering (K_us > 0)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Oversteering",
            "correct": false
          }
        ],
        "solution": [
          "Understeer means front tires require higher slip angle to generate needed cornering force."
        ]
      }
    ]
  },
  {
    "id": "vehicle-06",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "6. Oversteer & Lift-Off Spin Recovery",
    "topic": "Vehicle Instability",
    "summary": "Why lifting off throttle mid-corner unloads rear tires and triggers snap oversteer.",
    "scenario": "Electronic Stability Control (ESC) braking individual outer front wheels to arrest spins.",
    "intuition": "Lifting off throttle causes forward weight transfer, unloading rear tires and reducing rear cornering capacity. If rear slip angle exceeds front, yaw rate diverges into a spin. Recovery requires immediate counter-steering.",
    "notation": [
      {
        "sym": "ψ̇",
        "name": "Yaw Rate",
        "meaning": "Rotational rate about vertical Z-axis (deg/s)"
      }
    ],
    "formulas": [
      {
        "label": "Critical Speed (Oversteer)",
        "math": "v_{crit} = \\sqrt{\\frac{L}{-K_{us}}}",
        "desc": "Speed above which oversteering car becomes open-loop unstable"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_steer_ang",
        "label": "Counter-steer Angle",
        "min": -15,
        "max": 15,
        "step": 1,
        "val": -5,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "v6-p1",
        "title": "Problem 1: Counter-Steering Mechanics",
        "statement": "When a car begins to oversteer (rear slides out to the right), what steering input corrects it?",
        "options": [
          {
            "id": "a",
            "label": "A) Counter-steer smoothly into the slide (steer right)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Steer harder left",
            "correct": false
          }
        ],
        "solution": [
          "Counter-steering aligns front tires with vehicle velocity vector, restoring rear traction balance."
        ]
      }
    ]
  },
  {
    "id": "vehicle-07",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "7. Roll Center Height & Anti-Roll Bars",
    "topic": "Roll Stiffness",
    "summary": "Controlling body lean in corners without stiffening primary ride springs.",
    "scenario": "Adding a stiffer rear anti-roll bar to reduce front understeer in front-wheel-drive cars.",
    "intuition": "The kinematic roll center is the point about which the body rotates in roll. Anti-roll bars (sway bars) connect left and right suspension arms with a torsion spring, transferring roll resistance across the axle.",
    "notation": [
      {
        "sym": "k_\\phi",
        "name": "Roll Stiffness",
        "meaning": "Roll resistance torque per degree (N·m/deg)"
      }
    ],
    "formulas": [
      {
        "label": "Lateral Load Transfer in Roll",
        "math": "\\Delta F_{z,lat} = \\frac{k_\\phi · \\phi + m a_y h_{rc}}{t}",
        "desc": "Total roll load transfer across track width t"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_cg_h",
        "label": "CG Height (m)",
        "min": 0.3,
        "max": 0.8,
        "step": 0.05,
        "val": 0.48,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "v7-p1",
        "title": "Problem 1: Tuning Sway Bars",
        "statement": "Stiffening the front anti-roll bar causes the car to handle with:",
        "options": [
          {
            "id": "a",
            "label": "A) More understeer (shifts dynamic roll load to front axle)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) More oversteer",
            "correct": false
          }
        ],
        "solution": [
          "The axle with higher roll stiffness carries more dynamic load transfer, losing net grip first."
        ]
      }
    ]
  },
  {
    "id": "vehicle-08",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "8. Quarter-Car Suspension: Sprung vs Unsprung Mass",
    "topic": "Ride Dynamics",
    "summary": "Why lightweight forged alloy wheels dramatically improve ride quality and tire road holding.",
    "scenario": "Heavy solid truck axles pogo-sticking and bouncing off road ripples at high speed.",
    "intuition": "Sprung mass is supported above the springs (chassis, engine, passengers). Unsprung mass is below the springs (wheels, tires, brakes). A high sprung-to-unsprung mass ratio allows tires to track road bumps without shaking the car.",
    "notation": [
      {
        "sym": "m_s",
        "name": "Sprung Mass",
        "meaning": "Chassis mass supported on suspension"
      },
      {
        "sym": "m_u",
        "name": "Unsprung Mass",
        "meaning": "Wheel, tire, and brake caliper mass"
      }
    ],
    "formulas": [
      {
        "label": "Sprung-to-Unsprung Ratio",
        "math": "\\text{Ratio} = \\frac{m_s}{m_u}",
        "desc": "Higher ratio gives superior ride comfort"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_wheelbase",
        "label": "Wheelbase L",
        "min": 2.0,
        "max": 3.5,
        "step": 0.1,
        "val": 2.7,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "v8-p1",
        "title": "Problem 1: Unsprung Mass Components",
        "statement": "Which components belong to the 'Unsprung Mass' of a vehicle?",
        "options": [
          {
            "id": "a",
            "label": "A) Wheels, tires, brake calipers, wheel hubs, and suspension uprights",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Engine and passengers",
            "correct": false
          }
        ],
        "solution": [
          "Unsprung mass is everything between the road and the suspension springs."
        ]
      }
    ]
  },
  {
    "id": "vehicle-09",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "9. Suspension Natural Frequency (f_n = 1/2π √(k/m))",
    "topic": "Spring Rates",
    "summary": "Targeting 1.2 Hz for plush luxury sedans vs 3.0 Hz for track race cars.",
    "scenario": "Why excessively stiff springs bounce tires off rough pavement and destroy cornering traction.",
    "intuition": "The natural ride frequency f_n = (1/2π) √(k / m_s) determines ride firmness. Passenger cars use 1.0–1.4 Hz to avoid human motion sickness. Formula cars use 3.0–4.0 Hz to support aerodynamic downforce.",
    "notation": [
      {
        "sym": "f_n",
        "name": "Natural Frequency",
        "meaning": "Ride frequency in Hertz (Hz)"
      },
      {
        "sym": "k",
        "name": "Spring Rate",
        "meaning": "Suspension stiffness (N/m)"
      }
    ],
    "formulas": [
      {
        "label": "Natural Frequency Formula",
        "math": "f_n = \\frac{1}{2\\pi} · \\sqrt{\\frac{k}{m_s}}",
        "desc": "Undamped ride bounce frequency"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_cg_h",
        "label": "CG Height",
        "min": 0.3,
        "max": 0.7,
        "step": 0.05,
        "val": 0.5,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "v9-p1",
        "title": "Problem 1: Calculating Ride Frequency",
        "statement": "A quarter-car mass is 350 kg and spring rate is k = 35,000 N/m. What is natural frequency f_n?",
        "options": [
          {
            "id": "a",
            "label": "A) 1.59 Hz",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 10.0 Hz",
            "correct": false
          }
        ],
        "solution": [
          "ω_n = √(35000 / 350) = √100 = 10 rad/s. f_n = 10 / 2π = 1.59 Hz."
        ]
      }
    ]
  },
  {
    "id": "vehicle-10",
    "trackId": "vehicle",
    "trackTitle": "Vehicle Dynamics & Chassis Engineering",
    "trackIcon": "🏎️",
    "title": "10. Shock Absorber Damping Ratio (ζ) & Resonance",
    "topic": "Damper Tuning",
    "summary": "Controlling spring oscillations with viscous hydraulic valves.",
    "scenario": "Worn shock absorbers causing cars to bounce continuously like a pogo stick after hitting a highway dip.",
    "intuition": "A damper dissipates spring energy into heat. The damping ratio ζ = c / (2 √(k m_s)). Road cars target ζ ≈ 0.25–0.35 (comfortable underdamped, settles in 1.5 cycles). Race cars target ζ ≈ 0.65–0.70 for fast transient control.",
    "notation": [
      {
        "sym": "ζ",
        "name": "Damping Ratio",
        "meaning": "Fraction of critical damping (dimensionless)"
      }
    ],
    "formulas": [
      {
        "label": "Damping Ratio Formula",
        "math": "\\zeta = \\frac{c}{2 · \\sqrt{k · m_s}} = \\frac{c}{c_{crit}}",
        "desc": "Underdamped (<1), critically damped (=1)"
      }
    ],
    "simType": "vehicle_dynamics",
    "controls": [
      {
        "id": "veh_accel",
        "label": "Braking Pitch",
        "min": -1,
        "max": 0,
        "step": 0.1,
        "val": -0.6,
        "unit": "g"
      }
    ],
    "problems": [
      {
        "id": "v10-p1",
        "title": "Problem 1: Optimal Road Car Damping",
        "statement": "What damping ratio ζ provides optimal compromise between bump compliance and body control for road cars?",
        "options": [
          {
            "id": "a",
            "label": "A) ζ ≈ 0.25 to 0.35 (Underdamped, settles within 1–2 cycles)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) ζ = 5.0 (Rigid)",
            "correct": false
          }
        ],
        "solution": [
          "A damping ratio around 0.3 gives excellent comfort while damping out rebound within 1.5 cycles."
        ]
      }
    ]
  },
  {
    "id": "materials-01",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "1. Engineering Stress (σ = F/A) & Engineering Strain (ε = ΔL/L)",
    "topic": "Stress-Strain Basics",
    "summary": "Normalizing forces and deformations so material properties are independent of part size.",
    "scenario": "Calculating whether a 10mm bolt or a 20mm bolt is required to support a 5-ton passenger elevator safely.",
    "intuition": "Stress σ is force per unit area (Pascals, Pa; 1 MPa = 1 N/mm²). Strain ε is fractional elongation ΔL / L_0 (dimensionless). This allows comparing structural steel against aluminum regardless of bar size.",
    "notation": [
      {
        "sym": "σ",
        "name": "Normal Stress",
        "meaning": "Force per unit area: σ = F / A (MPa)"
      },
      {
        "sym": "ε",
        "name": "Normal Strain",
        "meaning": "Deformation ratio: ε = ΔL / L_0"
      }
    ],
    "formulas": [
      {
        "label": "Engineering Stress",
        "math": "\\sigma = \\frac{F}{A_0}",
        "desc": "Nominal tensile or compressive stress"
      },
      {
        "label": "Engineering Strain",
        "math": "\\varepsilon = \\frac{\\Delta L}{L_0}",
        "desc": "Fractional dimensional change"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Tensile Force (kN)",
        "min": 10,
        "max": 150,
        "step": 5,
        "val": 65,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "mat1-p1",
        "title": "Problem 1: Calculating Tensile Stress",
        "statement": "A 100 kN tensile force pulls a steel bar with cross-section A = 500 mm². What is stress σ?",
        "options": [
          {
            "id": "a",
            "label": "A) 200 MPa (200 N/mm²)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 50 MPa",
            "correct": false
          }
        ],
        "solution": [
          "σ = F / A = 100,000 N / 500 mm² = 200 N/mm² = 200 MPa."
        ]
      }
    ]
  },
  {
    "id": "materials-02",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "2. Hooke's Law & Young's Modulus of Elasticity (E)",
    "topic": "Material Stiffness",
    "summary": "The atomic spring constant: how much a material stretches elastically under load.",
    "scenario": "Why structural steel (E = 200 GPa) deflects 3 times less than aluminum (E = 70 GPa) under identical geometry.",
    "intuition": "In the elastic zone, atoms stretch like tiny interatomic springs. Stress is proportional to strain: σ = E · ε. When load is removed, the material springs back completely with zero permanent deformation.",
    "notation": [
      {
        "sym": "E",
        "name": "Young's Modulus",
        "meaning": "Elastic stiffness in Pascals (GPa)"
      }
    ],
    "formulas": [
      {
        "label": "Hooke's Law (1D)",
        "math": "\\sigma = E · \\varepsilon",
        "desc": "Linear elastic behavior"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Applied Load (kN)",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "mat2-p1",
        "title": "Problem 1: Elastic Strain in Steel",
        "statement": "A steel rod with E = 200 GPa is stressed to σ = 300 MPa. What is its elastic strain ε?",
        "options": [
          {
            "id": "a",
            "label": "A) ε = 0.0015 (0.15% elongation)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) ε = 1.5",
            "correct": false
          }
        ],
        "solution": [
          "ε = σ / E = 300e6 / 200e9 = 0.0015."
        ]
      }
    ]
  },
  {
    "id": "materials-03",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "3. Shear Stress (τ = V/A) & Shear Modulus (G)",
    "topic": "Shearing Forces",
    "summary": "Slicing forces that slide parallel atomic planes past each other.",
    "scenario": "Sizing drive shaft diameter to transmit 400 N·m engine torque without twisting apart.",
    "intuition": "Shear stress τ acts parallel to the cross-sectional surface. Shear strain γ measures angular distortion. The shear modulus G = E / [2(1 + ν)] links shear stress to angular shear strain: τ = G · γ.",
    "notation": [
      {
        "sym": "τ",
        "name": "Shear Stress",
        "meaning": "Parallel slicing force per area (MPa)"
      },
      {
        "sym": "G",
        "name": "Shear Modulus",
        "meaning": "Shear stiffness (GPa)"
      }
    ],
    "formulas": [
      {
        "label": "Shear Modulus Relation",
        "math": "G = \\frac{E}{2 · (1 + \\nu)}",
        "desc": "Isotropic elastic relation with Poisson's ratio"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Shear Force (kN)",
        "min": 10,
        "max": 120,
        "step": 5,
        "val": 40,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "mat3-p1",
        "title": "Problem 1: Calculating Shear Modulus",
        "statement": "For steel with E = 200 GPa and Poisson's ratio ν = 0.30, what is Shear Modulus G?",
        "options": [
          {
            "id": "a",
            "label": "A) G = 76.9 GPa",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) G = 200 GPa",
            "correct": false
          }
        ],
        "solution": [
          "G = E / [2 · (1 + ν)] = 200 / [2 · 1.30] = 76.92 GPa."
        ]
      }
    ]
  },
  {
    "id": "materials-04",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "4. Poisson's Ratio (ν = -ε_lat / ε_axial)",
    "topic": "Lateral Contraction",
    "summary": "Why stretching a rubber band makes it visibly thinner in width.",
    "scenario": "Rubber has ν ≈ 0.50 (incompressible) while cork has ν ≈ 0.0 (does not expand sideways when forced into a bottle).",
    "intuition": "When a solid is stretched axially, Poisson's ratio ν measures how much it contracts laterally: ν = -ε_lateral / ε_axial. For most metals, ν ≈ 0.28 to 0.33.",
    "notation": [
      {
        "sym": "ν",
        "name": "Poisson's Ratio",
        "meaning": "Lateral / axial strain ratio (dimensionless)"
      }
    ],
    "formulas": [
      {
        "label": "Poisson Contraction",
        "math": "\\varepsilon_{lat} = -\\nu · \\varepsilon_{axial}",
        "desc": "Transverse strain under axial load"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_diam",
        "label": "Diameter (mm)",
        "min": 8,
        "max": 25,
        "step": 1,
        "val": 16,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "mat4-p1",
        "title": "Problem 1: Lateral Contraction in Aluminum",
        "statement": "An aluminum bar (ν = 0.33) stretches axially by +0.003. What is its lateral strain?",
        "options": [
          {
            "id": "a",
            "label": "A) -0.00099 (Contracts in thickness by ~0.1%)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) +0.003",
            "correct": false
          }
        ],
        "solution": [
          "ε_lat = -0.33 · 0.003 = -0.00099."
        ]
      }
    ]
  },
  {
    "id": "materials-05",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "5. Tensile Testing: Yield Strength & 0.2% Offset",
    "topic": "Plastic Deformation",
    "summary": "The boundary where metal stops springing back and permanently bends.",
    "scenario": "Automobile crumple zones engineered to yield plastically and absorb crash kinetic energy safely.",
    "intuition": "Dislocations slip through the metal crystal lattice at the Yield Point σ_y. The 0.2% offset rule draws a line parallel to Young's modulus starting at 0.002 strain to define standardized yield strength.",
    "notation": [
      {
        "sym": "σ_y",
        "name": "Yield Strength",
        "meaning": "Onset of permanent plastic deformation (MPa)"
      }
    ],
    "formulas": [
      {
        "label": "0.2% Offset Yield Criterion",
        "math": "\\sigma_y = \\sigma(\\varepsilon = \\varepsilon_{elastic} + 0.002)",
        "desc": "Standard engineering yield definition"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Tensile Force (kN)",
        "min": 20,
        "max": 160,
        "step": 5,
        "val": 75,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "mat5-p1",
        "title": "Problem 1: Why Use 0.2% Offset?",
        "statement": "Why do engineering standards use a '0.2% offset' to define yield strength σ_y?",
        "options": [
          {
            "id": "a",
            "label": "A) Most metals transition smoothly without a sharp kink, requiring a standard reference point",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 0.2% is the fracture point",
            "correct": false
          }
        ],
        "solution": [
          "The 0.2% offset creates an unambiguous standard reference point for onset of permanent plastic deformation."
        ]
      }
    ]
  },
  {
    "id": "materials-06",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "6. Ultimate Tensile Strength (UTS) & Necking",
    "topic": "Failure Limits",
    "summary": "Maximum engineering stress before localized cross-section thinning begins.",
    "scenario": "Deep drawing sheet metal into beverage cans and vehicle fenders without tearing.",
    "intuition": "As strain hardening reaches its limit, deformation concentrates into a localized region called a 'neck'. The cross-sectional area shrinks rapidly, causing engineering stress to drop until brittle or ductile fracture occurs.",
    "notation": [
      {
        "sym": "σ_{uts}",
        "name": "Ultimate Tensile Strength",
        "meaning": "Peak engineering stress on curve (MPa)"
      }
    ],
    "formulas": [
      {
        "label": "True Stress vs Engineering Stress",
        "math": "\\sigma_{true} = \\sigma_{eng} · (1 + \\varepsilon_{eng})",
        "desc": "Accounts for cross-sectional area reduction"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Load (kN)",
        "min": 30,
        "max": 180,
        "step": 5,
        "val": 90,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "mat6-p1",
        "title": "Problem 1: Behavior Past UTS",
        "statement": "What happens to a tensile specimen once it passes its Ultimate Tensile Strength (UTS)?",
        "options": [
          {
            "id": "a",
            "label": "A) Localized necking begins and engineering stress drops until fracture",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) The material becomes 10× stronger",
            "correct": false
          }
        ],
        "solution": [
          "At UTS, deformation concentrates into a localized neck where true cross-sectional area shrinks rapidly."
        ]
      }
    ]
  },
  {
    "id": "materials-07",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "7. Factor of Safety (FoS) & Allowable Stress",
    "topic": "Safety Margins",
    "summary": "The ratio of material structural capability to maximum expected working stress.",
    "scenario": "Civil highway bridges designed with FoS = 2.0; passenger elevators with FoS = 4.0; orbital rockets with FoS = 1.25.",
    "intuition": "To account for material imperfections, manufacturing tolerances, and unexpected overload spikes, engineers derate working stresses: σ_allowable = σ_yield / FoS.",
    "notation": [
      {
        "sym": "FoS",
        "name": "Factor of Safety",
        "meaning": "FoS = σ_yield / σ_allowable"
      }
    ],
    "formulas": [
      {
        "label": "Allowable Stress Formula",
        "math": "\\sigma_{allow} = \\frac{\\sigma_{yield}}{\\text{FoS}}",
        "desc": "Safe working stress limit"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_diam",
        "label": "Rod Diam (mm)",
        "min": 10,
        "max": 25,
        "step": 1,
        "val": 16,
        "unit": "mm"
      }
    ],
    "problems": [
      {
        "id": "mat7-p1",
        "title": "Problem 1: Sizing Safe Allowable Stress",
        "statement": "A steel has yield strength σ_y = 360 MPa. If design FoS = 1.8, what is maximum allowable stress?",
        "options": [
          {
            "id": "a",
            "label": "A) 200 MPa (σ_y / FoS)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 648 MPa",
            "correct": false
          }
        ],
        "solution": [
          "σ_allow = 360 / 1.8 = 200 MPa."
        ]
      }
    ]
  },
  {
    "id": "materials-08",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "8. Cyclic Fatigue: The S-N Curve (Wöhler) & Endurance Limit",
    "topic": "Metal Fatigue",
    "summary": "Why parts fail at low stress after millions of microscopic vibration cycles.",
    "scenario": "Aloha Airlines Flight 243 cabin roof tearing off in mid-air from cyclic cabin pressurization micro-cracks.",
    "intuition": "Cyclic stress causes micro-cracks at rivet holes and grain boundaries to coalesce over time. Ferrous steels exhibit an Endurance Limit S_e: below this threshold, the part will theoretically survive infinite cycles!",
    "notation": [
      {
        "sym": "S_e",
        "name": "Endurance Limit",
        "meaning": "Cyclic stress for infinite fatigue life (~0.5 UTS)"
      },
      {
        "sym": "N_f",
        "name": "Cycles to Failure",
        "meaning": "Fatigue cycle life"
      }
    ],
    "formulas": [
      {
        "label": "Basquin's Fatigue Law",
        "math": "\\sigma_a = \\sigma_f' · (2N_f)^b",
        "desc": "High-cycle fatigue power law"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Cyclic Stress Amp",
        "min": 20,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "mat8-p1",
        "title": "Problem 1: Steel vs Aluminum Fatigue",
        "statement": "What is unique about ferrous steels compared to aluminum under cyclic fatigue?",
        "options": [
          {
            "id": "a",
            "label": "A) Steel has a true Endurance Limit S_e: below this stress it has theoretical infinite life!",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Aluminum never fatigues",
            "correct": false
          }
        ],
        "solution": [
          "Ferrous metals have an endurance limit (~50% of UTS). Aluminum has no endurance limit and will eventually fail if cycled long enough."
        ]
      }
    ]
  },
  {
    "id": "materials-09",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "9. Stress Concentration Factors (K_t) at Holes & Fillets",
    "topic": "Geometric Stress Raisers",
    "summary": "Why sharp interior corners multiply local stress by 300% and initiate cracks.",
    "scenario": "De Havilland Comet jetliner crashes caused by square window corners concentrating cabin pressurization stress.",
    "intuition": "Force lines bunch up around geometric discontinuities (holes, keyways, sharp inside corners). Local peak stress is σ_peak = K_t · σ_nominal, where K_t is the Stress Concentration Factor.",
    "notation": [
      {
        "sym": "K_t",
        "name": "Stress Concentration Factor",
        "meaning": "Peak stress / nominal stress (typically 2.0 to 3.5)"
      }
    ],
    "formulas": [
      {
        "label": "Stress Concentration Relation",
        "math": "\\sigma_{max} = K_t · \\sigma_{nom}",
        "desc": "Amplification of stress at geometric notches"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Nominal Load",
        "min": 20,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "mat9-p1",
        "title": "Problem 1: Peak Stress at a Hole",
        "statement": "A plate with a center hole carries nominal stress σ_nom = 80 MPa. If K_t = 3.0, what is peak stress at the hole edge?",
        "options": [
          {
            "id": "a",
            "label": "A) 240 MPa (easily causes localized yielding or fatigue cracks!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 80 MPa",
            "correct": false
          }
        ],
        "solution": [
          "σ_peak = 3.0 · 80 = 240 MPa."
        ]
      }
    ]
  },
  {
    "id": "materials-10",
    "trackId": "materials",
    "trackTitle": "Materials Science & Solid Mechanics",
    "trackIcon": "🧱",
    "title": "10. Creep, Hardness & Charpy Impact Toughness",
    "topic": "Extreme Environments",
    "summary": "High-temperature elongation over time and cold-temperature brittle fracture.",
    "scenario": "Why the Titanic's hull steel shattered brittlely upon hitting an iceberg in freezing ocean water.",
    "intuition": "Creep is time-dependent plastic flow at elevated temperatures (T > 0.4 T_melt). Impact toughness measures energy absorbed during high-speed fracture (Charpy test). Cold drops metals below their Ductile-to-Brittle Transition Temperature.",
    "notation": [
      {
        "sym": "DBTT",
        "name": "Transition Temp",
        "meaning": "Ductile-to-brittle transition temperature"
      }
    ],
    "formulas": [
      {
        "label": "Steady-State Creep Rate",
        "math": "\\dot{\\varepsilon}_{creep} = A · \\sigma^n · e^{-\\frac{Q}{RT}}",
        "desc": "Exponential thermally activated creep"
      }
    ],
    "simType": "materials_tensile",
    "controls": [
      {
        "id": "mat_force",
        "label": "Impact Energy",
        "min": 10,
        "max": 120,
        "step": 10,
        "val": 50,
        "unit": "J"
      }
    ],
    "problems": [
      {
        "id": "mat10-p1",
        "title": "Problem 1: Titanic Hull Failure",
        "statement": "Why did the Titanic's hull steel shatter brittlely upon hitting the iceberg in 1912?",
        "options": [
          {
            "id": "a",
            "label": "A) Freezing ocean water dropped the steel below its Ductile-to-Brittle Transition Temperature",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Ice was harder than steel",
            "correct": false
          }
        ],
        "solution": [
          "Early 20th century steels with high sulfur/phosphorus content underwent severe embrittlement below freezing."
        ]
      }
    ]
  },
  {
    "id": "statics-01",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "1. Free Body Diagrams (FBD): Isolating Supports & Forces",
    "topic": "Statics Foundation",
    "summary": "Drawing the isolated boundary of a body to reveal every applied force and reaction.",
    "scenario": "The #1 skill that separates successful civil/mechanical engineers from catastrophic structural collapses.",
    "intuition": "An FBD cuts a component free from its surroundings. Every physical contact (pins, rollers, cables, gravity) is replaced by an explicit vector arrow representing contact forces.",
    "notation": [
      {
        "sym": "FBD",
        "name": "Free Body Diagram",
        "meaning": "Isolated system force diagram"
      }
    ],
    "formulas": [
      {
        "label": "Equilibrium Condition",
        "math": "\\sum \\mathbf{F} = 0, \\quad \\sum \\mathbf{M} = 0",
        "desc": "No acceleration"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_length",
        "label": "Span L (m)",
        "min": 2,
        "max": 12,
        "step": 0.5,
        "val": 6,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "st1-p1",
        "title": "Problem 1: Replacing Pin Supports",
        "statement": "What must you include when replacing a pinned hinge support on a Free Body Diagram in 2D?",
        "options": [
          {
            "id": "a",
            "label": "A) Two reaction forces: one vertical (R_y) and one horizontal (R_x)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Only a moment",
            "correct": false
          }
        ],
        "solution": [
          "A pin hinge prevents translation in X and Y, producing two perpendicular reaction forces."
        ]
      }
    ]
  },
  {
    "id": "statics-02",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "2. Static Equilibrium in 2D: ΣFx = 0, ΣFy = 0, ΣM = 0",
    "topic": "Equations of Equilibrium",
    "summary": "Three unbreakable conservation equations ensuring an object neither slides nor tips over.",
    "scenario": "Calculating crane outrigger counterweights so a 50-ton mobile crane does not flip forward when lifting.",
    "intuition": "Newton's laws for stationary objects require zero acceleration. In 2D: (1) Sum of horizontal forces = 0, (2) Sum of vertical forces = 0, (3) Sum of rotational moments about any point = 0.",
    "notation": [
      {
        "sym": "Σ M = 0",
        "name": "Moment Equilibrium",
        "meaning": "Clockwise moments balance counter-clockwise"
      }
    ],
    "formulas": [
      {
        "label": "Moment of Force",
        "math": "M = F · d_\\perp",
        "desc": "Force times perpendicular lever arm distance"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_p",
        "label": "Load P (kN)",
        "min": 5,
        "max": 80,
        "step": 5,
        "val": 30,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st2-p1",
        "title": "Problem 1: Seesaw Balance",
        "statement": "A 400 N child sits 2.0 m from fulcrum. Where must an 800 N adult sit to balance the seesaw?",
        "options": [
          {
            "id": "a",
            "label": "A) 1.0 meter from the fulcrum (400 · 2 = 800 · 1)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 2.0 meters",
            "correct": false
          }
        ],
        "solution": [
          "Σ M = 0 => (400 N · 2.0 m) - (800 N · x) = 0 => 800 = 800 x => x = 1.0 m."
        ]
      }
    ]
  },
  {
    "id": "statics-03",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "3. Support Types: Pins, Rollers & Cantilever Clamps",
    "topic": "Boundary Restraints",
    "summary": "Why bridges are built with roller expansion bearings at one end to permit thermal expansion.",
    "scenario": "A bridge expanding 50mm in summer sun would buckle and destroy its concrete abutments without roller expansion joints.",
    "intuition": "Pin supports provide 2 reactions (R_x, R_y). Roller supports provide 1 reaction perpendicular to track (R_y), permitting free expansion. Fixed cantilever clamps provide 3 reactions (R_x, R_y, M).",
    "notation": [
      {
        "sym": "R_A, R_B",
        "name": "Support Reactions",
        "meaning": "Reactive ground forces holding beam in place"
      }
    ],
    "formulas": [
      {
        "label": "Support Degrees of Restraint",
        "math": "r_{pin} = 2, \\quad r_{roller} = 1, \\quad r_{fixed} = 3",
        "desc": "Number of restrained degrees of freedom"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_pos",
        "label": "Load Pos a (m)",
        "min": 1,
        "max": 5,
        "step": 0.5,
        "val": 3,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "st3-p1",
        "title": "Problem 1: Fixed Cantilever Reactions",
        "statement": "How many reaction components does a rigid, fixed cantilever wall support provide in 2D?",
        "options": [
          {
            "id": "a",
            "label": "A) Three: R_x, R_y, and a bending moment M",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) One: R_y only",
            "correct": false
          }
        ],
        "solution": [
          "A rigidly clamped fixed support prevents vertical movement, horizontal movement, and rotation."
        ]
      }
    ]
  },
  {
    "id": "statics-04",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "4. Truss Analysis: The Method of Joints",
    "topic": "Truss Mechanics",
    "summary": "Isolating each pin joint to calculate internal member tension and compression forces.",
    "scenario": "Bicycle frames, roof trusses, and railway bridge frameworks supporting heavy freight trains.",
    "intuition": "A truss consists of straight members joined at frictionless pins. Because forces are axial (tension or compression), isolating each joint provides two concurrent force equations: Σ F_x = 0, Σ F_y = 0.",
    "notation": [
      {
        "sym": "T / C",
        "name": "Tension / Compression",
        "meaning": "Tension pulls away from joint (+); Compression pushes into joint (-)"
      }
    ],
    "formulas": [
      {
        "label": "Joint Equilibrium",
        "math": "\\sum F_x = 0, \\quad \\sum F_y = 0",
        "desc": "Applied at each concurrent truss joint"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_p",
        "label": "Truss Apex Load",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 40,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st4-p1",
        "title": "Problem 1: Moment Equations at Truss Joints",
        "statement": "At a single pin joint in a truss, what equation can you NOT use to solve member forces?",
        "options": [
          {
            "id": "a",
            "label": "A) Σ M = 0 (All forces meet at a concurrent point, so moments are automatically zero)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Σ F_y = 0",
            "correct": false
          }
        ],
        "solution": [
          "Because all truss forces are concurrent at the pin center, only Σ F_x = 0 and Σ F_y = 0 apply at a joint."
        ]
      }
    ]
  },
  {
    "id": "statics-05",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "5. Truss Analysis: The Method of Sections",
    "topic": "Fast Truss Sizing",
    "summary": "Slicing through three truss members to directly solve internal forces in bridge centers.",
    "scenario": "Sizing the critical center chord steel members of a 100-meter railway span without solving 50 individual joints.",
    "intuition": "Cutting an imaginary section through an entire truss exposes internal member forces. Taking moments about convenient joint intersections solves critical chord loads directly in one step.",
    "notation": [
      {
        "sym": "F_{member}",
        "name": "Internal Axial Force",
        "meaning": "Direct tension or compression in truss bar (kN)"
      }
    ],
    "formulas": [
      {
        "label": "Section Equilibrium",
        "math": "\\sum M_{joint} = 0",
        "desc": "Solves one unknown member force directly"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_p",
        "label": "Load P (kN)",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st5-p1",
        "title": "Problem 1: Cutting Member Limits",
        "statement": "Why can you generally cut through a maximum of three unknown members in the Method of Sections?",
        "options": [
          {
            "id": "a",
            "label": "A) Because there are only three independent 2D equilibrium equations (ΣFx, ΣFy, ΣM)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Because trusses only have three sides",
            "correct": false
          }
        ],
        "solution": [
          "Three independent equilibrium equations can solve at most three algebraic unknowns."
        ]
      }
    ]
  },
  {
    "id": "statics-06",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "6. Zero-Force Members in Bridge & Roof Trusses",
    "topic": "Truss Inspection",
    "summary": "Spotting members that carry zero load under primary static conditions by inspection.",
    "scenario": "Zero-force members provide essential lateral buckling stability when unexpected crosswinds blow.",
    "intuition": "Rules: (1) If two non-collinear members meet at an unloaded joint, both carry zero force. (2) If three members meet at an unloaded joint where two are collinear, the third is a zero-force member.",
    "notation": [
      {
        "sym": "F = 0",
        "name": "Zero-Force Member",
        "meaning": "Carries zero axial force under current load case"
      }
    ],
    "formulas": [
      {
        "label": "Zero-Force Inspection Rule",
        "math": "F_3 = 0 \\quad \\text{if } F_1, F_2 \\text{ are collinear & joint unloaded}",
        "desc": "Rapid structural inspection"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_p",
        "label": "Load P",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 30,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st6-p1",
        "title": "Problem 1: Inspecting Unloaded Joints",
        "statement": "Two non-collinear truss members meet at an unloaded joint. What are their internal forces?",
        "options": [
          {
            "id": "a",
            "label": "A) Both are zero-force members!",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Both carry 100 kN",
            "correct": false
          }
        ],
        "solution": [
          "If only two non-collinear members meet at a joint with no external load, both must carry zero force."
        ]
      }
    ]
  },
  {
    "id": "statics-07",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "7. Internal Beam Slices: Normal, Shear & Bending Moment",
    "topic": "Internal Beam Forces",
    "summary": "Cutting an imaginary cross-section through a loaded beam to reveal internal stress.",
    "scenario": "Knowing why floor joists crack on their bottom surface under heavy weight instead of their top.",
    "intuition": "Slicing an internal cross-section exposes three internal equilibrium resultants: Normal force N(x), Shear force V(x), and Bending moment M(x). Downward bending puts top fibers in compression and bottom in tension.",
    "notation": [
      {
        "sym": "V(x)",
        "name": "Shear Force",
        "meaning": "Vertical slicing force across section (kN)"
      },
      {
        "sym": "M(x)",
        "name": "Bending Moment",
        "meaning": "Rotational bending torque curling section (kN·m)"
      }
    ],
    "formulas": [
      {
        "label": "Internal Resultant Equations",
        "math": "\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M_{cut} = 0",
        "desc": "Solves internal V(x) and M(x)"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_p",
        "label": "Point Load P",
        "min": 10,
        "max": 80,
        "step": 5,
        "val": 30,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st7-p1",
        "title": "Problem 1: Tension vs Compression in Beams",
        "statement": "When a simply supported beam bends downward under gravity load, the top fibers are in:",
        "options": [
          {
            "id": "a",
            "label": "A) Compression (shortening), while bottom fibers are in Tension (stretching)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Pure tension throughout",
            "correct": false
          }
        ],
        "solution": [
          "Curling downward compresses the top face and stretches the bottom face."
        ]
      }
    ]
  },
  {
    "id": "statics-08",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "8. Shear Force Diagrams (SFD): dV/dx = -w(x)",
    "topic": "Shear Distribution",
    "summary": "Graphing the vertical slicing load along every millimeter of a beam.",
    "scenario": "Locating where to add vertical steel stirrups in concrete beams to prevent 45° diagonal shear cracks.",
    "intuition": "The differential relationship dV/dx = -w(x) proves that the slope of the Shear Force Diagram equals the negative of the distributed load. Concentrated point loads create instantaneous vertical step jumps.",
    "notation": [
      {
        "sym": "w(x)",
        "name": "Distributed Load",
        "meaning": "Load per unit length: kN/m"
      }
    ],
    "formulas": [
      {
        "label": "Differential Shear Relation",
        "math": "\\frac{dV}{dx} = -w(x)",
        "desc": "Shear is the integral of distributed load"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_p",
        "label": "Load P (kN)",
        "min": 10,
        "max": 60,
        "step": 5,
        "val": 30,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st8-p1",
        "title": "Problem 1: Shape of SFD Under Point Load",
        "statement": "A simply supported beam carries a point load P at midpoint. What shape is the Shear Force Diagram?",
        "options": [
          {
            "id": "a",
            "label": "A) Constant positive step, dropping abruptly by P at load point, then constant negative step",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Parabolic curve",
            "correct": false
          }
        ],
        "solution": [
          "Point loads create instant vertical step discontinuities in shear force."
        ]
      }
    ]
  },
  {
    "id": "statics-09",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "9. Bending Moment Diagrams (BMD): dM/dx = V(x)",
    "topic": "Moment Distribution",
    "summary": "The bending moment is the mathematical integral of the shear force.",
    "scenario": "The peak bending moment occurs at the exact cross-section where shear force passes through zero.",
    "intuition": "Because dM/dx = V(x), change in bending moment between two points equals the area under the Shear Force Diagram. Where shear crosses zero (V = 0), bending moment reaches its absolute peak maximum.",
    "notation": [
      {
        "sym": "M_{max}",
        "name": "Maximum Bending Moment",
        "meaning": "Critical structural design moment (kN·m)"
      }
    ],
    "formulas": [
      {
        "label": "Max Moment: Simply Supported (Center Point Load)",
        "math": "M_{max} = \\frac{P · L}{4}",
        "desc": "Standard textbook benchmark"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_length",
        "label": "Span L (m)",
        "min": 4,
        "max": 12,
        "step": 0.5,
        "val": 8,
        "unit": "m"
      },
      {
        "id": "bm_load_p",
        "label": "Load P (kN)",
        "min": 10,
        "max": 60,
        "step": 5,
        "val": 40,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st9-p1",
        "title": "Problem 1: Max Moment Under Point Load",
        "statement": "A simply supported 8.0m girder carries P = 40 kN at its center. What is maximum moment M_max?",
        "options": [
          {
            "id": "a",
            "label": "A) 80 kN·m ((P · L) / 4 = (40 · 8) / 4)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 160 kN·m",
            "correct": false
          }
        ],
        "solution": [
          "M_max = (P · L) / 4 = (40 · 8.0) / 4 = 80 kN·m at the exact center."
        ]
      }
    ]
  },
  {
    "id": "statics-10",
    "trackId": "statics",
    "trackTitle": "Statics & Structural Analysis",
    "trackIcon": "🏛️",
    "title": "10. Euler-Bernoulli Bending Stress (σ = M·y / I)",
    "topic": "Section Sizing",
    "summary": "Why I-beams concentrate steel in outer flanges where distance 'y' is greatest.",
    "scenario": "Sizing floor joists: why a 2×8 beam is 4× stiffer than a 2×4 beam with only 2× the wood mass.",
    "intuition": "Bending stress σ = (M · y) / I is zero at the neutral axis (y = 0) and maximum at outer fibers. Moment of inertia for a rectangle is I = b h³ / 12: doubling beam height increases bending resistance by 8×!",
    "notation": [
      {
        "sym": "I",
        "name": "Second Moment of Area",
        "meaning": "Geometric bending resistance (m⁴ or mm⁴)"
      },
      {
        "sym": "y",
        "name": "Distance from Neutral Axis",
        "meaning": "Fiber distance from center (m)"
      }
    ],
    "formulas": [
      {
        "label": "Euler-Bernoulli Flexure Formula",
        "math": "\\sigma = \\frac{M · y}{I}",
        "desc": "Linear stress distribution across beam depth"
      }
    ],
    "simType": "statics_beam",
    "controls": [
      {
        "id": "bm_load_p",
        "label": "Load P",
        "min": 10,
        "max": 60,
        "step": 5,
        "val": 30,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "st10-p1",
        "title": "Problem 1: Calculating Bending Stress",
        "statement": "A beam has I = 2.0 × 10⁻⁵ m⁴ and experiences M = 40 kN·m. What is stress at y = 0.10 m?",
        "options": [
          {
            "id": "a",
            "label": "A) 200 MPa ((40,000 · 0.10) / 2.0e-5)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 20 MPa",
            "correct": false
          }
        ],
        "solution": [
          "σ = (M · y) / I = (40,000 · 0.10) / 2.0e-5 = 4,000 / 2.0e-5 = 200 MPa."
        ]
      }
    ]
  },
  {
    "id": "civil-01",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "1. Plain Concrete Mechanics: Compressive vs Tensile Strength",
    "topic": "Concrete Fundamentals",
    "summary": "Why unreinforced concrete collapses in brittle tension at barely 10% of compressive strength.",
    "scenario": "Pouring highway pavement slabs and building foundation footings.",
    "intuition": "Concrete is artificial stone. Micro-cracks naturally exist in the cement paste matrix. Under compression, micro-cracks close; under tension, micro-cracks rapidly propagate, causing catastrophic brittle fracture.",
    "notation": [
      {
        "sym": "f'_c",
        "name": "Compressive Strength",
        "meaning": "28-day cylinder strength (typically 25–40 MPa)"
      }
    ],
    "formulas": [
      {
        "label": "Concrete Tensile Split Strength",
        "math": "f_t \\approx 0.56 · \\sqrt{f'_c} \\approx 0.10 · f'_c",
        "desc": "Barely 10% of compressive capacity"
      }
    ],
    "simType": "civil_concrete_buckling",
    "controls": [
      {
        "id": "civ_rebar_as",
        "label": "Rebar As (mm²)",
        "min": 400,
        "max": 2500,
        "step": 100,
        "val": 1200,
        "unit": "mm²"
      }
    ],
    "problems": [
      {
        "id": "civ1-p1",
        "title": "Problem 1: Estimating Concrete Tensile Strength",
        "statement": "A concrete mix has compressive strength f'_c = 30 MPa. What is its estimated tensile split strength?",
        "options": [
          {
            "id": "a",
            "label": "A) ~3.0 MPa (barely 10% of compressive strength)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 30 MPa",
            "correct": false
          }
        ],
        "solution": [
          "Concrete is strong under compression, but weak and micro-cracked in tension (~10%)."
        ]
      }
    ]
  },
  {
    "id": "civil-02",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "2. Reinforced Concrete (RC) Mechanics & Tension Rebar",
    "topic": "Composite Mechanics",
    "summary": "Placing ductile high-strength steel rebar where tensile stresses develop.",
    "scenario": "Why rebar is cast at the bottom of simply supported beams and top of cantilever balconies.",
    "intuition": "Steel rebar carries the tensile loads that would shatter plain concrete. Steel and concrete have almost identical coefficients of thermal expansion (α ≈ 12 × 10⁻⁶ /°C), ensuring temperature swings don't crack the bond.",
    "notation": [
      {
        "sym": "f_y",
        "name": "Rebar Yield Strength",
        "meaning": "Grade 60 = 420 MPa; Grade 40 = 280 MPa"
      }
    ],
    "formulas": [
      {
        "label": "Internal Couple Balance",
        "math": "C = T \\implies 0.85 · f'_c · a · b = A_s · f_y",
        "desc": "Concrete compression equals steel tension"
      }
    ],
    "simType": "civil_concrete_buckling",
    "controls": [
      {
        "id": "civ_rebar_as",
        "label": "Rebar Area A_s",
        "min": 400,
        "max": 2000,
        "step": 100,
        "val": 1000,
        "unit": "mm²"
      }
    ],
    "problems": [
      {
        "id": "civ2-p1",
        "title": "Problem 1: Thermal Compatibility",
        "statement": "Why can steel and concrete be cast together into composite structures without separating in summer heat?",
        "options": [
          {
            "id": "a",
            "label": "A) They share almost identical coefficients of thermal expansion (α ≈ 12 × 10⁻⁶ /°C)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Concrete acts as a glue",
            "correct": false
          }
        ],
        "solution": [
          "Identical thermal expansion ensures seasonal temperature swings do not tear the internal bond apart."
        ]
      }
    ]
  },
  {
    "id": "civil-03",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "3. Neutral Axis Location & Whitney Stress Block",
    "topic": "RC Analysis",
    "summary": "Treating concrete compression as an equivalent rectangular stress block of depth 'a'.",
    "scenario": "Calculating building slab moment capacities under building code standards (ACI 318 / Eurocode 2).",
    "intuition": "Concrete in tension cracks completely and carries zero load. The top compression zone is modeled as an equivalent Whitney stress block of intensity 0.85 f'_c and depth a = (A_s f_y) / (0.85 f'_c b).",
    "notation": [
      {
        "sym": "a",
        "name": "Whitney Block Depth",
        "meaning": "Depth of compressive concrete block (mm)"
      }
    ],
    "formulas": [
      {
        "label": "Whitney Block Depth Formula",
        "math": "a = \\frac{A_s · f_y}{0.85 · f'_c · b}",
        "desc": "Derived by setting compression C = tension T"
      }
    ],
    "simType": "civil_concrete_buckling",
    "controls": [
      {
        "id": "civ_rebar_as",
        "label": "Rebar As (mm²)",
        "min": 500,
        "max": 2000,
        "step": 100,
        "val": 1200,
        "unit": "mm²"
      }
    ],
    "problems": [
      {
        "id": "civ3-p1",
        "title": "Problem 1: Tensile Concrete Assumption",
        "statement": "In an RC beam, what assumption is made about the cracked concrete in the tension zone?",
        "options": [
          {
            "id": "a",
            "label": "A) It carries ZERO tensile force (steel rebar carries 100% of tension)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) It carries 50%",
            "correct": false
          }
        ],
        "solution": [
          "Building codes assume tensile concrete cracks completely, transferring all tension to steel rebar."
        ]
      }
    ]
  },
  {
    "id": "civil-04",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "4. Nominal Bending Capacity of RC Beams (M_n)",
    "topic": "Beam Capacity",
    "summary": "M_n = A_s · f_y · (d - a/2): tension-compression couple moment arm.",
    "scenario": "Designing reinforced concrete warehouse beams supporting heavy manufacturing equipment.",
    "intuition": "The internal resisting moment is tension T multiplied by the internal lever arm (d - a/2), where d is the effective depth to the rebar centerline. M_n = A_s f_y (d - a/2).",
    "notation": [
      {
        "sym": "M_n",
        "name": "Nominal Moment Capacity",
        "meaning": "Theoretical bending strength before safety reduction factor (kN·m)"
      }
    ],
    "formulas": [
      {
        "label": "Nominal Moment Capacity Formula",
        "math": "M_n = A_s · f_y · \\left(d - \\frac{a}{2}\\right)",
        "desc": "Couple force times lever arm"
      }
    ],
    "simType": "civil_concrete_buckling",
    "controls": [
      {
        "id": "civ_rebar_as",
        "label": "Rebar As (mm²)",
        "min": 500,
        "max": 2500,
        "step": 100,
        "val": 1000,
        "unit": "mm²"
      }
    ],
    "problems": [
      {
        "id": "civ4-p1",
        "title": "Problem 1: Calculating Moment Capacity",
        "statement": "A beam has A_s = 1,000 mm² (f_y = 400 MPa) with internal lever arm (d - a/2) = 400 mm. What is M_n?",
        "options": [
          {
            "id": "a",
            "label": "A) 160 kN·m (1,000 · 400 · 0.400)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 40 kN·m",
            "correct": false
          }
        ],
        "solution": [
          "M_n = A_s · f_y · lever_arm = (1,000e-6) · (400e6) · (0.400) = 160,000 N·m = 160 kN·m."
        ]
      }
    ]
  },
  {
    "id": "civil-05",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "5. Steel Columns: Compressive Crushing vs Buckling",
    "topic": "Stability Theory",
    "summary": "Short stubby columns crush; tall slender columns spontaneously buckle sideways.",
    "scenario": "Building crane collapses and scaffolding failures under vertical axial weight.",
    "intuition": "A short column fails when compressive stress exceeds yield strength (P = A · σ_y). A slender column fails by elastic geometric buckling at a load far below yield stress.",
    "notation": [
      {
        "sym": "KL/r",
        "name": "Slenderness Ratio",
        "meaning": "Effective length divided by radius of gyration"
      }
    ],
    "formulas": [
      {
        "label": "Slenderness Ratio Definition",
        "math": "\\lambda = \\frac{K · L}{r} = \\frac{K · L}{\\sqrt{I / A}}",
        "desc": "Higher slenderness = extreme buckling hazard"
      }
    ],
    "simType": "civil_concrete_buckling",
    "controls": [
      {
        "id": "civ_col_len",
        "label": "Column Height L (m)",
        "min": 2,
        "max": 8,
        "step": 0.5,
        "val": 4.5,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "civ5-p1",
        "title": "Problem 1: Why Tall Columns Buckle",
        "statement": "Why do tall building columns fail at loads far below the steel's yield strength σ_y?",
        "options": [
          {
            "id": "a",
            "label": "A) Lateral elastic column buckling occurs before yield stress is reached",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Gravity gets stronger",
            "correct": false
          }
        ],
        "solution": [
          "Geometric instability (buckling) dominates slender compressed members."
        ]
      }
    ]
  },
  {
    "id": "civil-06",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "6. Euler's Critical Column Buckling Load (P_cr)",
    "topic": "Euler Buckling",
    "summary": "P_cr = (π² · E · I) / (K · L)²: notice that doubling column height cuts load by 4×!",
    "scenario": "Designing structural steel building frameworks and hydraulic cylinder ram rods.",
    "intuition": "Euler proved that an axially compressed column becomes unstable at critical load P_cr = π² E I / (KL)². Notice that length L is squared in the denominator!",
    "notation": [
      {
        "sym": "P_{cr}",
        "name": "Critical Buckling Load",
        "meaning": "Axial load causing spontaneous sideways bowing (N)"
      }
    ],
    "formulas": [
      {
        "label": "Euler Buckling Formula",
        "math": "P_{cr} = \\frac{\\pi^2 · E · I}{(K · L)^2}",
        "desc": "Inversely proportional to length squared"
      }
    ],
    "simType": "civil_concrete_buckling",
    "controls": [
      {
        "id": "civ_col_len",
        "label": "Column Height L",
        "min": 2,
        "max": 8,
        "step": 0.5,
        "val": 4.0,
        "unit": "m"
      },
      {
        "id": "civ_col_load",
        "label": "Axial Load P",
        "min": 100,
        "max": 800,
        "step": 50,
        "val": 450,
        "unit": "kN"
      }
    ],
    "problems": [
      {
        "id": "civ6-p1",
        "title": "Problem 1: Calculating Buckling Load",
        "statement": "A pinned steel column has L = 4.0m, E = 200 GPa, and I = 5.0 × 10⁻⁶ m⁴. What is Euler load P_cr?",
        "options": [
          {
            "id": "a",
            "label": "A) 617 kN",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 100 kN",
            "correct": false
          }
        ],
        "solution": [
          "P_cr = (π² · 200e9 · 5.0e-6) / (4.0)² = 9,869,600 / 16 = 616,850 N ≈ 617 kN."
        ]
      }
    ]
  },
  {
    "id": "civil-07",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "7. Effective Length Factors (K): Pin-Pin vs Fixed-Free",
    "topic": "Boundary Restraints",
    "summary": "How clamping column ends quadruples resistance to buckling.",
    "scenario": "Why flagpole cantilevers (K = 2.0) buckle under 1/16th the load of fixed-fixed columns (K = 0.5)!",
    "intuition": "Effective length K·L is the distance between zero-moment inflection points. Pinned-pinned has K = 1.0. Fixed-fixed has K = 0.5 (4× stronger!). Fixed-free flagpole has K = 2.0 (4× weaker!).",
    "notation": [
      {
        "sym": "K",
        "name": "Effective Length Factor",
        "meaning": "0.5 (fixed-fixed), 1.0 (pinned), 2.0 (cantilever)"
      }
    ],
    "formulas": [
      {
        "label": "Effective Length Relation",
        "math": "L_e = K · L",
        "desc": "Virtual pinned buckling length"
      }
    ],
    "simType": "civil_concrete_buckling",
    "controls": [
      {
        "id": "civ_col_end",
        "label": "End Boundary K",
        "min": 0.5,
        "max": 2.0,
        "step": 0.5,
        "val": 1.0,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "civ7-p1",
        "title": "Problem 1: Fixed-Fixed Factor K",
        "statement": "What is the effective length factor K for a column rigidly clamped at both base and top?",
        "options": [
          {
            "id": "a",
            "label": "A) K = 0.50 (Effectively halves flexible length, multiplying buckling load by 4×!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) K = 2.0",
            "correct": false
          }
        ],
        "solution": [
          "Fixed-fixed ends introduce inflection points at 0.25L and 0.75L, yielding K = 0.5."
        ]
      }
    ]
  },
  {
    "id": "civil-08",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "8. Soil as a Three-Phase Medium: Voids & Unit Weight",
    "topic": "Soil Basics",
    "summary": "Soil is composed of solid mineral grains, pore water, and void air spaces.",
    "scenario": "Compacting highway embankments with vibrating rollers to eliminate air voids and prevent future road dips.",
    "intuition": "Soil volume is partitioned into solid mineral volume V_s, water volume V_w, and air volume V_a. Void ratio e = V_v / V_s. Unit weight γ = W_total / V_total.",
    "notation": [
      {
        "sym": "e",
        "name": "Void Ratio",
        "meaning": "Volume of voids / volume of solids"
      },
      {
        "sym": "γ",
        "name": "Soil Unit Weight",
        "meaning": "Total weight density (typically 17–21 kN/m³)"
      }
    ],
    "formulas": [
      {
        "label": "Void Ratio Definition",
        "math": "e = \\frac{V_v}{V_s} = \\frac{V_{air} + V_{water}}{V_{solid}}",
        "desc": "Key geotechnical packing parameter"
      }
    ],
    "simType": "soil_mechanics",
    "controls": [
      {
        "id": "soil_unit_wt",
        "label": "Unit Weight γ",
        "min": 16,
        "max": 22,
        "step": 0.5,
        "val": 19,
        "unit": "kN/m³"
      }
    ],
    "problems": [
      {
        "id": "civ8-p1",
        "title": "Problem 1: Defining Soil Porosity",
        "statement": "What does 'Soil Porosity' n measure?",
        "options": [
          {
            "id": "a",
            "label": "A) Volume of void spaces divided by total soil volume: V_v / V_total",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Total weight",
            "correct": false
          }
        ],
        "solution": [
          "Porosity n is the percentage of total soil volume occupied by voids: n = V_v / V_tot."
        ]
      }
    ]
  },
  {
    "id": "civil-09",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "9. Karl Terzaghi's Principle of Effective Stress (σ' = σ - u)",
    "topic": "Geotechnical Cornerstone",
    "summary": "Water pressure has zero shear strength; inter-granular contact stress controls everything.",
    "scenario": "Why heavy rainstorms cause hillside mudslides and foundation settlement.",
    "intuition": "Terzaghi proved soil shear strength and settlement depend solely on Effective Stress: σ' = σ_total - u, where u is pore water pressure. Rising water pressure pushes grains apart, destroying friction!",
    "notation": [
      {
        "sym": "σ'",
        "name": "Effective Stress",
        "meaning": "Grain-to-grain contact stress (kPa)"
      },
      {
        "sym": "u",
        "name": "Pore Water Pressure",
        "meaning": "Fluid pressure inside soil voids (kPa)"
      }
    ],
    "formulas": [
      {
        "label": "Terzaghi's Effective Stress Principle",
        "math": "\\sigma' = \\sigma_{total} - u",
        "desc": "Foundational law of soil mechanics"
      }
    ],
    "simType": "soil_mechanics",
    "controls": [
      {
        "id": "soil_water_tbl",
        "label": "Water Table Depth (m)",
        "min": 0,
        "max": 6,
        "step": 0.5,
        "val": 3.0,
        "unit": "m"
      }
    ],
    "problems": [
      {
        "id": "civ9-p1",
        "title": "Problem 1: Calculating Effective Stress",
        "statement": "Total overburden is σ = 100 kPa and pore water pressure is u = 40 kPa. What is effective stress σ'?",
        "options": [
          {
            "id": "a",
            "label": "A) 60 kPa (σ' = σ - u)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 140 kPa",
            "correct": false
          }
        ],
        "solution": [
          "Effective stress σ' = 100 - 40 = 60 kPa. Intergranular friction drops when water pressure rises!"
        ]
      }
    ]
  },
  {
    "id": "civil-10",
    "trackId": "civil",
    "trackTitle": "Civil Engineering: Concrete, Steel & Soils",
    "trackIcon": "🏗️",
    "title": "10. Mohr-Coulomb Shear Strength & Retaining Walls",
    "topic": "Earth Pressure",
    "summary": "τ = c' + σ' · tan(φ'): calculating lateral thrust on concrete retaining walls.",
    "scenario": "Designing highway cuts, basement retaining walls, and port sea walls.",
    "intuition": "Soil shear strength is τ_f = c' + σ' tan(φ'). Active earth pressure coefficient K_a = (1 - sin φ') / (1 + sin φ'). Total lateral thrust on a wall of height H is P_a = 0.5 K_a γ H².",
    "notation": [
      {
        "sym": "φ'",
        "name": "Friction Angle",
        "meaning": "Internal soil friction angle (typically 28° to 38°)"
      },
      {
        "sym": "K_a",
        "name": "Rankine Active Earth Coefficient",
        "meaning": "Horizontal-to-vertical earth pressure ratio"
      }
    ],
    "formulas": [
      {
        "label": "Rankine Active Thrust on Wall",
        "math": "P_a = \\frac{1}{2} · K_a · \\gamma · H^2",
        "desc": "Horizontal thrust pushing against wall"
      }
    ],
    "simType": "soil_mechanics",
    "controls": [
      {
        "id": "soil_height",
        "label": "Wall Height H (m)",
        "min": 2,
        "max": 8,
        "step": 0.5,
        "val": 5.0,
        "unit": "m"
      },
      {
        "id": "soil_phi",
        "label": "Friction Angle φ (°)",
        "min": 25,
        "max": 40,
        "step": 1,
        "val": 30,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "civ10-p1",
        "title": "Problem 1: Rankine Active Coefficient",
        "statement": "For a sand with friction angle φ' = 30°, what is Rankine active coefficient K_a?",
        "options": [
          {
            "id": "a",
            "label": "A) K_a = 0.333 (1/3)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 0.500",
            "correct": false
          }
        ],
        "solution": [
          "K_a = (1 - sin 30°) / (1 + sin 30°) = 0.50 / 1.50 = 1/3 ≈ 0.333."
        ]
      }
    ]
  },
  {
    "id": "ballistics-01",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "1. 2D Projectile Kinematics in Vacuum",
    "topic": "Ideal Trajectories",
    "summary": "Decomposing motion into constant horizontal velocity and constant vertical gravity.",
    "scenario": "Sports ball trajectory baselines before air drag is added.",
    "intuition": "In vacuum, horizontal velocity is constant: v_x = v_0 cos θ. Vertical motion accelerates downward at g: v_y = v_0 sin θ - gt. Range is R = (v_0² sin 2θ) / g.",
    "notation": [
      {
        "sym": "v_0",
        "name": "Launch Velocity",
        "meaning": "Muzzle speed in m/s"
      },
      {
        "sym": "θ",
        "name": "Launch Angle",
        "meaning": "Angle above horizontal"
      }
    ],
    "formulas": [
      {
        "label": "Vacuum Projectile Range",
        "math": "R = \\frac{v_0^2 · \\sin(2\\theta)}{g}",
        "desc": "Maximum at 45° in vacuum"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_v0",
        "label": "Velocity v0 (m/s)",
        "min": 20,
        "max": 150,
        "step": 5,
        "val": 50,
        "unit": "m/s"
      },
      {
        "id": "proj_angle",
        "label": "Angle θ (°)",
        "min": 15,
        "max": 75,
        "step": 5,
        "val": 45,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "bal1-p1",
        "title": "Problem 1: Vacuum Trajectory Apex",
        "statement": "A projectile launched at 50 m/s at 45° in vacuum reaches what maximum height?",
        "options": [
          {
            "id": "a",
            "label": "A) 63.7 meters ((v0 · sin θ)² / 2g)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 127 meters",
            "correct": false
          }
        ],
        "solution": [
          "v_0y = 50 · sin 45° = 35.35 m/s. H_max = (35.35)² / (2 · 9.81) = 63.71 m."
        ]
      }
    ]
  },
  {
    "id": "ballistics-02",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "2. Quadratic Atmospheric Air Drag (F_d = 1/2 ρ v² C_d A)",
    "topic": "Aerodynamic Retardation",
    "summary": "Why real artillery shells travel 40% shorter than vacuum calculations predict.",
    "scenario": "Designing aerodynamic boat-tail nose cones for long-range ballistic projectiles.",
    "intuition": "Air drag opposes velocity in vector direction -v̂: F_drag = 1/2 ρ v² C_d A. Because drag scales with velocity squared v², fast projectiles decelerate violently in dense low altitude air.",
    "notation": [
      {
        "sym": "C_d",
        "name": "Drag Coefficient",
        "meaning": "Shape factor (0.05 for bullet, 0.47 for sphere)"
      }
    ],
    "formulas": [
      {
        "label": "Quadratic Drag Equation",
        "math": "\\mathbf{F}_d = -\\frac{1}{2} · \\rho · v^2 · C_d · A · \\hat{\\mathbf{v}}",
        "desc": "Opposes instantaneous velocity"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_v0",
        "label": "Launch Speed",
        "min": 30,
        "max": 150,
        "step": 5,
        "val": 80,
        "unit": "m/s"
      },
      {
        "id": "proj_drag_cd",
        "label": "Drag Coeff Cd",
        "min": 0.0,
        "max": 1.0,
        "step": 0.05,
        "val": 0.35,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "bal2-p1",
        "title": "Problem 1: Drag Force Scaling",
        "statement": "How does aerodynamic drag change when a projectile's speed doubles?",
        "options": [
          {
            "id": "a",
            "label": "A) Drag quadruples (4×) because drag is proportional to velocity squared v²",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Doubles",
            "correct": false
          }
        ],
        "solution": [
          "F_d = 0.5 · ρ · v² · C_d · A scales with v²."
        ]
      }
    ]
  },
  {
    "id": "ballistics-03",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "3. Terminal Falling Velocity (v_t)",
    "topic": "Steady-State Falling",
    "summary": "The speed where downward gravitational weight exactly equals upward aerodynamic drag.",
    "scenario": "Skydivers altering body orientation to change terminal velocity from 200 km/h (belly-to-earth) to 320 km/h (head-down dive).",
    "intuition": "At terminal velocity, drag equals weight: 1/2 ρ v_t² C_d A = m · g. Solving for velocity: v_t = √((2 m g) / (ρ C_d A)). Net acceleration drops to zero.",
    "notation": [
      {
        "sym": "v_t",
        "name": "Terminal Velocity",
        "meaning": "Maximum falling speed in fluid (m/s)"
      }
    ],
    "formulas": [
      {
        "label": "Terminal Velocity Formula",
        "math": "v_t = \\sqrt{\\frac{2 · m · g}{\\rho · C_d · A}}",
        "desc": "Forces in dynamic equilibrium"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_v0",
        "label": "Initial Speed",
        "min": 20,
        "max": 120,
        "step": 5,
        "val": 60,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "bal3-p1",
        "title": "Problem 1: Acceleration at Terminal Velocity",
        "statement": "At terminal velocity, what is the net acceleration of a falling object?",
        "options": [
          {
            "id": "a",
            "label": "A) Exactly ZERO (drag balances gravity)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 9.81 m/s²",
            "correct": false
          }
        ],
        "solution": [
          "Net force F_net = mg - F_drag = 0, so acceleration a = 0."
        ]
      }
    ]
  },
  {
    "id": "ballistics-04",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "4. Trajectory Asymmetry & Optimal Launch Angles in Air",
    "topic": "Atmospheric Ballistics",
    "summary": "Why optimal launch angle in air drops from 45° down to ~32°–35°.",
    "scenario": "Snipers and long-range ballistic flight computers calculating firing solutions.",
    "intuition": "Drag continuously strips away forward horizontal momentum throughout flight. The projectile falls steeply at the end, making the trajectory an asymmetric teardrop.",
    "notation": [
      {
        "sym": "θ_{opt}",
        "name": "Optimal Launch Angle",
        "meaning": "~32° to 35° in air with drag"
      }
    ],
    "formulas": [
      {
        "label": "Coupled Drag ODEs",
        "math": "m \\frac{dv_x}{dt} = -F_d \\cos\\theta, \\quad m \\frac{dv_y}{dt} = -mg - F_d \\sin\\theta",
        "desc": "Nonlinear trajectory ODEs"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_angle",
        "label": "Launch Angle θ",
        "min": 20,
        "max": 65,
        "step": 1,
        "val": 35,
        "unit": "°"
      }
    ],
    "problems": [
      {
        "id": "bal4-p1",
        "title": "Problem 1: Why Trajectories Are Asymmetric",
        "statement": "In air with drag, why is the descending side of a trajectory steeper than the ascending side?",
        "options": [
          {
            "id": "a",
            "label": "A) Air drag continuously removes forward horizontal kinetic energy throughout flight",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Gravity increases with time",
            "correct": false
          }
        ],
        "solution": [
          "Drag bleeds horizontal velocity, so the projectile falls almost vertically at the end of its arc."
        ]
      }
    ]
  },
  {
    "id": "ballistics-05",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "5. Conservation of Momentum in Variable-Mass Systems",
    "topic": "Rocket Dynamics",
    "summary": "How expelling high-speed exhaust gas pushes a rocket forward in the vacuum of space.",
    "scenario": "Rockets do NOT push against ambient air; they recoil against their own expelled exhaust propellant!",
    "intuition": "By conservation of momentum, expelling exhaust mass dm at velocity v_e imparts forward thrust to the rocket: F_thrust = ṁ · v_e = (dm/dt) · v_e.",
    "notation": [
      {
        "sym": "v_e",
        "name": "Exhaust Velocity",
        "meaning": "Effective propellant exit speed (m/s)"
      }
    ],
    "formulas": [
      {
        "label": "Rocket Thrust Equation",
        "math": "F_{thrust} = \\dot{m} · v_e + (P_e - P_a) · A_e",
        "desc": "Momentum thrust plus nozzle pressure thrust"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_v0",
        "label": "Exhaust Speed (m/s)",
        "min": 50,
        "max": 200,
        "step": 10,
        "val": 120,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "bal5-p1",
        "title": "Problem 1: Rocket Thrust in Vacuum",
        "statement": "Can a rocket engine generate thrust in the vacuum of deep space?",
        "options": [
          {
            "id": "a",
            "label": "A) Yes, thrust is generated by momentum reaction: F = ṁ · v_e",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) No, it has no air to push against",
            "correct": false
          }
        ],
        "solution": [
          "Rocket thrust is pure internal momentum exchange: F_thrust = (dm/dt) · v_e."
        ]
      }
    ]
  },
  {
    "id": "ballistics-06",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "6. Tsiolkovsky's Rocket Equation (Δv = v_e ln(m_0/m_f))",
    "topic": "Spaceflight Math",
    "summary": "The exponential tyranny of the rocket equation and mass ratios.",
    "scenario": "Why 90% of a rocket on the launch pad is propellant, not structural metal or payload.",
    "intuition": "Integrating momentum conservation over the burn yields: Δv = v_e · ln(m_0 / m_f). The natural logarithm is brutal: to gain linear Δv, mass ratio must grow exponentially!",
    "notation": [
      {
        "sym": "m_0 / m_f",
        "name": "Mass Ratio",
        "meaning": "Initial wet mass / burnout dry mass"
      }
    ],
    "formulas": [
      {
        "label": "Tsiolkovsky Rocket Equation",
        "math": "\\Delta v = v_e · \\ln\\left(\\frac{m_0}{m_f}\\right)",
        "desc": "Governs all orbital rocket mechanics"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_v0",
        "label": "Exhaust Velocity",
        "min": 20,
        "max": 200,
        "step": 10,
        "val": 100,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "bal6-p1",
        "title": "Problem 1: Calculating Rocket Delta-V",
        "statement": "A rocket with v_e = 3,000 m/s has mass ratio m_0 / m_f = 5.0. What Δv does it achieve?",
        "options": [
          {
            "id": "a",
            "label": "A) 4,828 m/s (3,000 · ln(5.0))",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 15,000 m/s",
            "correct": false
          }
        ],
        "solution": [
          "Δv = 3000 · ln(5) = 3000 · 1.6094 = 4,828 m/s = 4.83 km/s."
        ]
      }
    ]
  },
  {
    "id": "ballistics-07",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "7. Specific Impulse (I_sp) & Rocket Engine Efficiency",
    "topic": "Engine Efficiency",
    "summary": "Thrust produced per weight flow rate of fuel: v_e = I_sp · g_0.",
    "scenario": "Solid rocket boosters (260s) vs Kerosene/LOX (310s) vs Hydrolox (450s) vs Ion thrusters (3,000s).",
    "intuition": "Specific impulse I_sp measures propellant efficiency in seconds: I_sp = v_e / g_0. A higher I_sp reduces propellant mass required for a given mission Δv.",
    "notation": [
      {
        "sym": "I_{sp}",
        "name": "Specific Impulse",
        "meaning": "Propellant fuel economy in seconds (s)"
      }
    ],
    "formulas": [
      {
        "label": "Specific Impulse Relation",
        "math": "v_e = I_{sp} · g_0",
        "desc": "g_0 = 9.80665 m/s²"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_v0",
        "label": "Effective Speed",
        "min": 50,
        "max": 150,
        "step": 5,
        "val": 80,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "bal7-p1",
        "title": "Problem 1: Converting I_sp to Exhaust Velocity",
        "statement": "An engine has I_sp = 320 seconds. What is its effective exhaust velocity v_e?",
        "options": [
          {
            "id": "a",
            "label": "A) 3,138 m/s (320 · 9.80665)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 320 m/s",
            "correct": false
          }
        ],
        "solution": [
          "v_e = I_sp · g_0 = 320 · 9.80665 = 3,138.1 m/s."
        ]
      }
    ]
  },
  {
    "id": "ballistics-08",
    "trackId": "ballistics",
    "trackTitle": "Kinematics, Ballistics & Spaceflight",
    "trackIcon": "🚀",
    "title": "8. Multi-Stage Staging & Orbital Velocity Requirements",
    "topic": "Orbital Mechanics",
    "summary": "Why single-stage rockets cannot reach Low Earth Orbit (LEO requires ~9.4 km/s Δv).",
    "scenario": "Discarding empty metal propellant tanks so subsequent stages don't accelerate dead structural weight.",
    "intuition": "Dropping empty tanks resets the mass ratio m_0 / m_f for the upper stage. Staging adds the velocity increments: Δv_total = Δv_stage1 + Δv_stage2.",
    "notation": [
      {
        "sym": "Δv_{LEO}",
        "name": "Orbital Delta-V",
        "meaning": "~9.4 km/s required to reach orbit"
      }
    ],
    "formulas": [
      {
        "label": "Multi-Stage Delta-V Sum",
        "math": "\\Delta v_{total} = \\sum_{i=1}^N v_{e,i} · \\ln\\left(\\frac{m_{0,i}}{m_{f,i}}\\right)",
        "desc": "Sum of velocity increments"
      }
    ],
    "simType": "projectile_rocket",
    "controls": [
      {
        "id": "proj_v0",
        "label": "Stage 1 Speed",
        "min": 40,
        "max": 120,
        "step": 5,
        "val": 80,
        "unit": "m/s"
      }
    ],
    "problems": [
      {
        "id": "bal8-p1",
        "title": "Problem 1: Why Multistage Rockets?",
        "statement": "Why do all orbital rockets (Saturn V, Falcon 9) use multi-stage staging?",
        "options": [
          {
            "id": "a",
            "label": "A) Discarding empty dry tank mass allows the upper stage to achieve much higher Δv",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) To make the rocket taller",
            "correct": false
          }
        ],
        "solution": [
          "Dropping empty tanks resets the mass ratio m_0/m_f for the upper stage, multiplying final velocity."
        ]
      }
    ]
  },
  {
    "id": "particles-01",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "1. The Standard Model: Quarks, Leptons & Generations",
    "topic": "Subatomic Particles",
    "summary": "The 17 fundamental building blocks of all matter in the universe.",
    "scenario": "Protons and neutrons composed of Up and Down quarks bound by gluons.",
    "intuition": "Matter is made of 6 Quarks (Up, Down, Charm, Strange, Top, Bottom) and 6 Leptons (Electron, Muon, Tau, and their 3 neutrinos). Protons are (uud), neutrons are (udd).",
    "notation": [
      {
        "sym": "q_u, q_d",
        "name": "Quark Charges",
        "meaning": "Up = +2/3, Down = -1/3"
      }
    ],
    "formulas": [
      {
        "label": "Proton Quark Composition",
        "math": "p = (uud) \\implies \\frac{2}{3} + \\frac{2}{3} - \\frac{1}{3} = +1",
        "desc": "Net unit positive charge"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_energy",
        "label": "Proton Energy (MeV)",
        "min": 5,
        "max": 50,
        "step": 1,
        "val": 18,
        "unit": "MeV"
      }
    ],
    "problems": [
      {
        "id": "pt1-p1",
        "title": "Problem 1: Proton Quarks",
        "statement": "What quarks make up a common proton?",
        "options": [
          {
            "id": "a",
            "label": "A) Two Up quarks and one Down quark (uud)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Two Down quarks and one Up",
            "correct": false
          }
        ],
        "solution": [
          "Proton charge = +2/3 + 2/3 - 1/3 = +1."
        ]
      }
    ]
  },
  {
    "id": "particles-02",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "2. The Four Fundamental Forces & Gauge Bosons",
    "topic": "Forces of Nature",
    "summary": "Gravity, Electromagnetism (Photon), Strong Nuclear (Gluon), Weak Nuclear (W/Z).",
    "scenario": "Why atomic nuclei stay bound together despite electrostatic proton-proton repulsion.",
    "intuition": "The Strong force (gluons) binds quarks into hadrons. Electromagnetism (photons) binds atoms. The Weak force (W±, Z⁰) mediates beta decay. Gravity mediates cosmic mass.",
    "notation": [
      {
        "sym": "W±, Z⁰",
        "name": "Weak Bosons",
        "meaning": "Massive gauge bosons mediating weak nuclear decay"
      }
    ],
    "formulas": [
      {
        "label": "Beta Minus Decay",
        "math": "n \\to p + e^- + \\bar{\\nu}_e",
        "desc": "Down quark converts into Up quark via W- boson"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_bfield",
        "label": "Magnetic Field B",
        "min": 0.5,
        "max": 3.0,
        "step": 0.1,
        "val": 1.8,
        "unit": "T"
      }
    ],
    "problems": [
      {
        "id": "pt2-p1",
        "title": "Problem 1: Force Behind Beta Decay",
        "statement": "Which fundamental force is responsible for radioactive beta decay?",
        "options": [
          {
            "id": "a",
            "label": "A) The Weak Nuclear Force (mediated by W± and Z⁰ bosons)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Gravity",
            "correct": false
          }
        ],
        "solution": [
          "The weak force allows quarks to change flavor (Down quark into Up quark), creating beta decay."
        ]
      }
    ]
  },
  {
    "id": "particles-03",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "3. Special Relativity: Time Dilation & Lorentz Factor (γ)",
    "topic": "Relativistic Mechanics",
    "summary": "Why clocks tick slower and masses increase as particles approach light speed.",
    "scenario": "GPS satellites requiring relativistic time corrections every microsecond or mapping fails by 11 km/day.",
    "intuition": "The Lorentz factor γ = 1 / √(1 - v²/c²) blows up toward infinity as v approaches c. Time dilates (Δt' = γ Δt) and relativistic momentum is p = γ m_0 v.",
    "notation": [
      {
        "sym": "γ",
        "name": "Lorentz Factor",
        "meaning": "γ = 1 / √(1 - v²/c²)"
      }
    ],
    "formulas": [
      {
        "label": "Lorentz Factor Formula",
        "math": "\\gamma = \\frac{1}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        "desc": "Reaches 2.0 at 86.6% c"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_energy",
        "label": "Beam Kinetic Energy",
        "min": 5,
        "max": 50,
        "step": 1,
        "val": 25,
        "unit": "MeV"
      }
    ],
    "problems": [
      {
        "id": "pt3-p1",
        "title": "Problem 1: Calculating Lorentz Factor at 0.866c",
        "statement": "A proton travels at 86.6% light speed (v/c = 0.866). What is its Lorentz factor γ?",
        "options": [
          {
            "id": "a",
            "label": "A) γ = 2.0 (Time is dilated by 2×; relativistic mass is doubled!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) γ = 1.0",
            "correct": false
          }
        ],
        "solution": [
          "γ = 1 / √(1 - (0.866)²) = 1 / √(1 - 0.75) = 1 / √0.25 = 1 / 0.50 = 2.0."
        ]
      }
    ]
  },
  {
    "id": "particles-04",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "4. Invariant Relativistic Energy-Momentum: E² = (pc)² + (m₀c²)²",
    "topic": "Einstein's Equation",
    "summary": "The complete relativistic relation unifying mass, momentum, and total energy.",
    "scenario": "Massless photons having real momentum p = E / c and pushing solar sails in space.",
    "intuition": "For a stationary particle (p = 0), this reduces to E = m_0 c². For massless particles (m_0 = 0), E = p c. Relativistic mass and kinetic energy are unified in 4-momentum.",
    "notation": [
      {
        "sym": "m_0 c²",
        "name": "Rest Energy",
        "meaning": "938.27 MeV for proton, 0.511 MeV for electron"
      }
    ],
    "formulas": [
      {
        "label": "Relativistic Energy-Momentum",
        "math": "E^2 = (p · c)^2 + (m_0 · c^2)^2",
        "desc": "Invariant energy-momentum hyperboloid"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_energy",
        "label": "Energy (MeV)",
        "min": 10,
        "max": 50,
        "step": 2,
        "val": 18,
        "unit": "MeV"
      }
    ],
    "problems": [
      {
        "id": "pt4-p1",
        "title": "Problem 1: Rest Energy Limit",
        "statement": "If a particle has rest mass m_0 and is at rest (p = 0), what does E² = (pc)² + (m_0c²)² reduce to?",
        "options": [
          {
            "id": "a",
            "label": "A) E = m_0 · c² (The iconic mass-energy equivalence!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) E = 0",
            "correct": false
          }
        ],
        "solution": [
          "Setting momentum p = 0 gives E = m_0 c²."
        ]
      }
    ]
  },
  {
    "id": "particles-05",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "5. Cyclotron Particle Acceleration: Gyroradius (r = mv/qB)",
    "topic": "Particle Accelerators",
    "summary": "How magnetic fields steer charged ions in expanding circular paths.",
    "scenario": "Medical cyclotrons synthesizing cancer-imaging isotopes inside hospital basements.",
    "intuition": "Lorentz force F = q(v × B) provides centripetal acceleration: q v B = m v² / r. The orbit radius is r = (m v) / (q B) = p / (q B). At relativistic speeds: r = (γ m_0 v) / (q B).",
    "notation": [
      {
        "sym": "r",
        "name": "Larmor Gyroradius",
        "meaning": "Orbit radius in magnetic field (m)"
      }
    ],
    "formulas": [
      {
        "label": "Cyclotron Radius Formula",
        "math": "r = \\frac{p}{q · B} = \\frac{\\gamma · m_0 · v}{q · B}",
        "desc": "Bending radius under Lorentz force"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_bfield",
        "label": "Magnetic Field B",
        "min": 0.5,
        "max": 3.0,
        "step": 0.1,
        "val": 1.8,
        "unit": "T"
      },
      {
        "id": "pt_energy",
        "label": "Proton Energy",
        "min": 5,
        "max": 40,
        "step": 1,
        "val": 18,
        "unit": "MeV"
      }
    ],
    "problems": [
      {
        "id": "pt5-p1",
        "title": "Problem 1: Bending Radius in 1.5 T Field",
        "statement": "A proton (q = 1.6e-19 C, m = 1.67e-27 kg) moves at 3.0e7 m/s in B = 1.5 T. What is orbit radius r?",
        "options": [
          {
            "id": "a",
            "label": "A) 0.209 meters (20.9 cm radius)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 2.09 meters",
            "correct": false
          }
        ],
        "solution": [
          "r = (m · v) / (q · B) = (1.67e-27 · 3.0e7) / (1.60e-19 · 1.5) = 5.01e-20 / 2.40e-19 = 0.2087 m."
        ]
      }
    ]
  },
  {
    "id": "particles-06",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "6. Relativistic Synchrotrons & RF Frequency Modulation",
    "topic": "High Energy Machines",
    "summary": "Why simple cyclotrons fail above 20 MeV due to relativistic mass increase.",
    "scenario": "The Large Hadron Collider (LHC) accelerating protons to 99.999999% light speed across a 27 km ring.",
    "intuition": "In classic cyclotrons, cyclotron frequency ω = qB/m is constant. But relativistic mass dilation γ increases the orbital period, causing particles to arrive late at the RF accelerating gap.",
    "notation": [
      {
        "sym": "ω_c",
        "name": "Cyclotron Frequency",
        "meaning": "ω = qB / (γ m)"
      }
    ],
    "formulas": [
      {
        "label": "Relativistic Cyclotron Frequency",
        "math": "\\omega = \\frac{q · B}{\\gamma · m_0}",
        "desc": "Drops as energy and γ increase"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_energy",
        "label": "Energy (MeV)",
        "min": 10,
        "max": 50,
        "step": 2,
        "val": 30,
        "unit": "MeV"
      }
    ],
    "problems": [
      {
        "id": "pt6-p1",
        "title": "Problem 1: Relativistic RF Desynchronization",
        "statement": "Why must synchrotron radio-frequency cavity frequencies vary as particles accelerate?",
        "options": [
          {
            "id": "a",
            "label": "A) Relativistic mass dilation γ increases orbit period, causing particles to lag fixed RF",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) To save electricity",
            "correct": false
          }
        ],
        "solution": [
          "Relativistic mass dilation causes particles to take longer per revolution, requiring frequency modulation."
        ]
      }
    ]
  },
  {
    "id": "particles-07",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "7. Radioactive Decay Kinetics & Half-Life (N(t) = N_0 (1/2)^(t/t_½))",
    "topic": "Nuclear Kinetics",
    "summary": "Exponential decay of unstable isotopes.",
    "scenario": "Dating ancient archaeological artifacts using Carbon-14 (half-life = 5,730 years).",
    "intuition": "Nuclear decay is a Poisson process. The number of remaining undecayed nuclei follows N(t) = N_0 e^{-λ t} = N_0 (1/2)^{t / t_{1/2}}, where decay constant is λ = ln(2) / t_{1/2}.",
    "notation": [
      {
        "sym": "t_{1/2}",
        "name": "Half-Life",
        "meaning": "Time for 50% of sample to decay"
      }
    ],
    "formulas": [
      {
        "label": "Radioactive Decay Law",
        "math": "N(t) = N_0 · \\left(\\frac{1}{2}\\right)^{\\frac{t}{t_{1/2}}}",
        "desc": "Exponential population decay"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_halflife",
        "label": "Half-Life (min)",
        "min": 10,
        "max": 300,
        "step": 10,
        "val": 110,
        "unit": "min"
      },
      {
        "id": "pt_time_elap",
        "label": "Elapsed Time (min)",
        "min": 0,
        "max": 600,
        "step": 15,
        "val": 220,
        "unit": "min"
      }
    ],
    "problems": [
      {
        "id": "pt7-p1",
        "title": "Problem 1: Fluorine-18 Decay",
        "statement": "Fluorine-18 has a half-life of 110 minutes. What percentage remains after 330 minutes (3 half-lives)?",
        "options": [
          {
            "id": "a",
            "label": "A) 12.5% (0.5³ = 1/8)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 33.3%",
            "correct": false
          }
        ],
        "solution": [
          "Remaining fraction = (1/2)³ = 1/8 = 0.125 = 12.5%."
        ]
      }
    ]
  },
  {
    "id": "particles-08",
    "trackId": "particles",
    "trackTitle": "Particle Physics & Nuclear Energy",
    "trackIcon": "🔬",
    "title": "8. Nuclear Binding Energy Curve: Fission vs Fusion",
    "topic": "Nuclear Energy",
    "summary": "Iron-56 sits at the absolute peak of binding energy per nucleon.",
    "scenario": "Nuclear power plants splitting Uranium-235 (fission) vs stars fusing Hydrogen into Helium (fusion).",
    "intuition": "Binding energy per nucleon increases from Hydrogen up to Iron-56 (8.8 MeV/nucleon), then drops slowly toward Uranium. Fusing light elements or splitting heavy elements releases mass deficit Δm as energy E = Δm c².",
    "notation": [
      {
        "sym": "Δm",
        "name": "Mass Defect",
        "meaning": "Difference between sum of individual nucleon masses and bound nucleus mass"
      }
    ],
    "formulas": [
      {
        "label": "Nuclear Binding Energy",
        "math": "E_b = \\Delta m · c^2 = [Z · m_p + (A - Z) · m_n - m_{nucleus}] · c^2",
        "desc": "Peak stability at Iron-56"
      }
    ],
    "simType": "particle_cyclotron",
    "controls": [
      {
        "id": "pt_energy",
        "label": "Binding Energy (MeV)",
        "min": 5,
        "max": 25,
        "step": 1,
        "val": 18,
        "unit": "MeV"
      }
    ],
    "problems": [
      {
        "id": "pt8-p1",
        "title": "Problem 1: Energy from Fusion vs Fission",
        "statement": "Why does fusing hydrogen release energy while fusing iron absorbs energy?",
        "options": [
          {
            "id": "a",
            "label": "A) Hydrogen has lower binding energy per nucleon than helium; iron is already at peak stability",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Iron is cold",
            "correct": false
          }
        ],
        "solution": [
          "Elements lighter than iron release energy by fusing; elements heavier than iron release energy by fission."
        ]
      }
    ]
  },
  {
    "id": "math_notation-01",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "1. The Greek Alphabet in Engineering: Master Overview",
    "topic": "Greek Notation",
    "summary": "Why engineers use Greek symbols for stresses, strains, angles, and constants.",
    "scenario": "Decoding technical research papers, standards, and equations with total confidence.",
    "intuition": "Engineers use Greek letters as standardized shorthand: σ for normal stress, τ for shear stress/torque, ε for strain, ρ for density, μ for viscosity/friction, ω for angular frequency, λ for wavelength.",
    "notation": [
      {
        "sym": "σ, τ, ε, ρ, μ, ω, λ",
        "name": "Greek Engineering Standard",
        "meaning": "Universal shorthand symbols"
      }
    ],
    "formulas": [
      {
        "label": "Greek Symbol Equivalence",
        "math": "\\sigma = \\frac{F}{A}, \\quad \\tau = \\frac{T r}{J}, \\quad \\omega = 2\\pi f",
        "desc": "Physical variable conventions"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_freq",
        "label": "Frequency ω",
        "min": 1,
        "max": 10,
        "step": 0.5,
        "val": 5,
        "unit": "rad/s"
      }
    ],
    "problems": [
      {
        "id": "mat1-p1",
        "title": "Problem 1: Standard Stress Notation",
        "statement": "What Greek letters traditionally represent normal stress, shear stress, and shear strain?",
        "options": [
          {
            "id": "a",
            "label": "A) σ (Sigma) = normal stress, τ (Tau) = shear stress, γ (Gamma) = shear strain",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) α, β, δ",
            "correct": false
          }
        ],
        "solution": [
          "Standard mechanical/civil convention: σ (normal), τ (shear), γ (shear strain)."
        ]
      }
    ]
  },
  {
    "id": "math_notation-02",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "2. The Del / Nabla Operator (∇): Gradient as Steepest Ascent",
    "topic": "Vector Calculus",
    "summary": "∇f = [∂f/∂x, ∂f/∂y, ∂f/∂z]: a vector pointing uphill toward maximum increase.",
    "scenario": "Heat conduction: Fourier's law q = -k ∇T shows heat flows directly opposite the temperature gradient.",
    "intuition": "The Nabla operator ∇ represents spatial differentiation. When applied to a scalar field T(x,y,z), the gradient ∇T is a vector pointing in the direction of steepest rate of increase, with magnitude equal to the slope.",
    "notation": [
      {
        "sym": "∇",
        "name": "Nabla / Del Operator",
        "meaning": "Spatial vector differential: [∂/∂x, ∂/∂y, ∂/∂z]"
      }
    ],
    "formulas": [
      {
        "label": "Gradient Vector",
        "math": "\\nabla T = \\frac{\\partial T}{\\partial x}\\hat{\\mathbf{i}} + \\frac{\\partial T}{\\partial y}\\hat{\\mathbf{j}} + \\frac{\\partial T}{\\partial z}\\hat{\\mathbf{k}}",
        "desc": "Direction of fastest increase"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_amp",
        "label": "Gradient Amplitude",
        "min": 10,
        "max": 100,
        "step": 5,
        "val": 50,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "mat2-p1",
        "title": "Problem 1: Gradient of 2D Temperature Field",
        "statement": "If temperature is T(x,y) = x² + y², what is the gradient vector ∇T at point (2, 3)?",
        "options": [
          {
            "id": "a",
            "label": "A) ∇T = [4, 6]",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) ∇T = [2, 3]",
            "correct": false
          }
        ],
        "solution": [
          "∂T/∂x = 2x = 4; ∂T/∂y = 2y = 6. Gradient vector is [4, 6]."
        ]
      }
    ]
  },
  {
    "id": "math_notation-03",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "3. Divergence (∇ · v): Flux Outflow & Incompressibility",
    "topic": "Field Sources & Sinks",
    "summary": "Does fluid or field create outward flux (>0 source) or disappear inward (<0 sink)?",
    "scenario": "Incompressible aerodynamics: ∇ · v = 0 proves that air density remains constant along streamlines.",
    "intuition": "The dot product of del with a vector field measures the net outward flux per unit volume: ∇ · v = ∂v_x/∂x + ∂v_y/∂y + ∂v_z/∂z. If ∇ · v = 0, the flow is incompressible.",
    "notation": [
      {
        "sym": "∇ · v",
        "name": "Divergence",
        "meaning": "Scalar measure of source/sink density (1/s)"
      }
    ],
    "formulas": [
      {
        "label": "Incompressibility Condition",
        "math": "\\nabla \\cdot \\mathbf{v} = 0",
        "desc": "No mass created or destroyed in control volume"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_freq",
        "label": "Frequency",
        "min": 1,
        "max": 4,
        "step": 0.2,
        "val": 2,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "mat3-p1",
        "title": "Problem 1: Physical Meaning of ∇ · v = 0",
        "statement": "If a velocity field has ∇ · v = 0 everywhere, what does this physically prove?",
        "options": [
          {
            "id": "a",
            "label": "A) The fluid is incompressible; mass cannot accumulate or disappear at any point",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) The fluid is stationary",
            "correct": false
          }
        ],
        "solution": [
          "Zero divergence means whatever volume enters a box must leave it: incompressible flow."
        ]
      }
    ]
  },
  {
    "id": "math_notation-04",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "4. Curl (∇ × v): Microscopic Swirl & Vorticity",
    "topic": "Field Rotation",
    "summary": "Would a tiny paddle wheel placed in the fluid spin?",
    "scenario": "Faraday's law ∇ × E = -∂B/∂t: changing magnetic fields generate curling electric fields.",
    "intuition": "The cross product ∇ × v measures the local circulation density or angular velocity of a vector field. If ∇ × v = 0, the field is irrotational and can be expressed as the gradient of a scalar potential.",
    "notation": [
      {
        "sym": "∇ × v",
        "name": "Curl (Vorticity)",
        "meaning": "Microscopic rotation vector (rad/s)"
      }
    ],
    "formulas": [
      {
        "label": "Curl of Vector Field",
        "math": "\\nabla \\times \\mathbf{v} = \\det \\begin{bmatrix} \\hat{\\mathbf{i}} & \\hat{\\mathbf{j}} & \\hat{\\mathbf{k}} \\\\ \\frac{\\partial}{\\partial x} & \\frac{\\partial}{\\partial y} & \\frac{\\partial}{\\partial z} \\\\ v_x & v_y & v_z \\end{bmatrix}",
        "desc": "Rotational circulation"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_amp",
        "label": "Vorticity Scale",
        "min": 10,
        "max": 80,
        "step": 5,
        "val": 40,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "mat4-p1",
        "title": "Problem 1: Irrotational Fields",
        "statement": "If a vector field has ∇ × v = 0 everywhere, what is the field called?",
        "options": [
          {
            "id": "a",
            "label": "A) Irrotational (Conservative; can be expressed as gradient of a scalar potential!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Viscous",
            "correct": false
          }
        ],
        "solution": [
          "Curl-free fields are irrotational and conservative (like gravity and static electric fields)."
        ]
      }
    ]
  },
  {
    "id": "math_notation-05",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "5. The Laplacian Operator (∇²): Spatial Curvature & Diffusion",
    "topic": "Diffusion Equations",
    "summary": "∇²f = ∂²f/∂x² + ∂²f/∂y² + ∂²f/∂z²: comparing a point to the average of its neighbors.",
    "scenario": "Steady-state heat distribution and Laplace's equation for electrostatic potential ∇²V = 0.",
    "intuition": "The Laplacian ∇²f is the divergence of the gradient. In heat flow ∂T/∂t = α ∇²T: if a point is colder than its neighbors (∇²T > 0), temperature increases over time.",
    "notation": [
      {
        "sym": "∇²",
        "name": "Laplacian Operator",
        "meaning": "Divergence of gradient: ∇ · ∇ (1/m²)"
      }
    ],
    "formulas": [
      {
        "label": "Laplace's Equation",
        "math": "\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} = 0",
        "desc": "Steady-state potential in charge-free region"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_freq",
        "label": "Frequency",
        "min": 1,
        "max": 4,
        "step": 0.2,
        "val": 1.5,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "mat5-p1",
        "title": "Problem 1: Steady-State Heat Equation",
        "statement": "What physical equation governs steady-state heat conduction without internal heat generation?",
        "options": [
          {
            "id": "a",
            "label": "A) Laplace's Equation: ∇²T = 0",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) E = mc²",
            "correct": false
          }
        ],
        "solution": [
          "When heat flow balances in steady state, spatial concavity ∇²T = 0."
        ]
      }
    ]
  },
  {
    "id": "math_notation-06",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "6. Line & Closed Contour Integrals (∮ F · dr)",
    "topic": "Circulation & Work",
    "summary": "Adding up force components along a travel path: work W = ∫ F · dr.",
    "scenario": "Kirchhoff's Voltage Law: ∮ E · dl = 0 around any closed circuit loop in electrostatics.",
    "intuition": "A line integral accumulates the tangential component of a vector field along a curve. For a closed loop (∮), in a conservative field (gravity, electrostatics), the integral is identically zero.",
    "notation": [
      {
        "sym": "∮",
        "name": "Closed Contour Integral",
        "meaning": "Line integral around a complete closed loop"
      }
    ],
    "formulas": [
      {
        "label": "Work Line Integral",
        "math": "W = \\int_C \\mathbf{F} · d\\mathbf{r}",
        "desc": "Accumulated work along path C"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_amp",
        "label": "Field Loop",
        "min": 10,
        "max": 60,
        "step": 5,
        "val": 30,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "mat6-p1",
        "title": "Problem 1: Closed Loop in Gravity Field",
        "statement": "What is the value of ∮ F · dr around any closed loop in a conservative gravity field?",
        "options": [
          {
            "id": "a",
            "label": "A) Exactly ZERO (net work done hiking in a closed loop back to start is zero!)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Infinite",
            "correct": false
          }
        ],
        "solution": [
          "In any conservative field, the closed loop line integral ∮ is identically zero."
        ]
      }
    ]
  },
  {
    "id": "math_notation-07",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "7. Summation (Σ) & Product (Π) Operators in Engineering",
    "topic": "Discrete Mathematics",
    "summary": "Looping summations in statics equilibrium and product reliability in safety systems.",
    "scenario": "Calculating total aircraft flight control reliability R_sys = Π R_i from individual subsystem failure probabilities.",
    "intuition": "Capital Sigma (Σ) means 'loop and add'. Capital Pi (Π) means 'loop and multiply'. In system reliability, if components fail independently, overall reliability is the product of individual reliabilities.",
    "notation": [
      {
        "sym": "Σ",
        "name": "Capital Sigma",
        "meaning": "Summation operator"
      },
      {
        "sym": "Π",
        "name": "Capital Pi",
        "meaning": "Product operator"
      }
    ],
    "formulas": [
      {
        "label": "System Reliability Formula",
        "math": "R_{system} = \\prod_{i=1}^n R_i = R_1 · R_2 · \\dots · R_n",
        "desc": "Reliability of independent series components"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_freq",
        "label": "Rate",
        "min": 1,
        "max": 4,
        "step": 0.2,
        "val": 2,
        "unit": ""
      }
    ],
    "problems": [
      {
        "id": "mat7-p1",
        "title": "Problem 1: Three Redundant Sensors",
        "statement": "If an aircraft has 3 independent safety sensors each with 99% reliability (0.99), what is R_sys?",
        "options": [
          {
            "id": "a",
            "label": "A) 0.970 (0.99 · 0.99 · 0.99 = 97.0% overall reliability)",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) 0.990",
            "correct": false
          }
        ],
        "solution": [
          "System reliability of series components is the product Π: 0.99³ = 0.970299."
        ]
      }
    ]
  },
  {
    "id": "math_notation-08",
    "trackId": "math_notation",
    "trackTitle": "The Engineer's Math & Notation Decoder",
    "trackIcon": "📐",
    "title": "8. Differential Equations: Physical Intuition for ODEs",
    "topic": "Dynamic Modeling",
    "summary": "Relating a function to its rates of change: m·ẍ + c·ẋ + k·x = F(t).",
    "scenario": "Vibrations in car suspensions, aircraft wing flutter, and RLC electrical oscillations.",
    "intuition": "In m ẍ + c ẋ + k x = F(t): m ẍ is inertia resisting acceleration, c ẋ is damping resisting velocity, and k x is spring restoring force resisting position.",
    "notation": [
      {
        "sym": "ẋ, ẍ",
        "name": "Newtonian Dot Notation",
        "meaning": "ẋ = dx/dt (velocity), ẍ = d²x/dt² (acceleration)"
      }
    ],
    "formulas": [
      {
        "label": "Harmonic Oscillator ODE",
        "math": "m · \\ddot{x} + c · \\dot{x} + k · x = F(t)",
        "desc": "Universal second-order dynamic equation"
      }
    ],
    "simType": "maxwell_wave",
    "controls": [
      {
        "id": "em_freq",
        "label": "Frequency ω",
        "min": 1,
        "max": 6,
        "step": 0.2,
        "val": 3,
        "unit": "rad/s"
      }
    ],
    "problems": [
      {
        "id": "mat8-p1",
        "title": "Problem 1: Meaning of c·ẋ Term",
        "statement": "In the classic oscillator ODE m·ẍ + c·ẋ + k·x = 0, what physical mechanism does c·ẋ represent?",
        "options": [
          {
            "id": "a",
            "label": "A) Viscous damping dissipation force proportional to velocity ẋ = dx/dt",
            "correct": true
          },
          {
            "id": "b",
            "label": "B) Spring stiffness",
            "correct": false
          }
        ],
        "solution": [
          "c · ẋ is damping (shock absorber resisting speed); k · x is spring stiffness resisting position."
        ]
      }
    ]
  }
];

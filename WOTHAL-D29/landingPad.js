//
//  landingPad.js
//
//  Created by Alezia Kurdis, December 2nd, 2026.
//  Copyright 2026, Overte e.V.
//
//  Set color on the landing pad in the WOTHAL - scenery.
//
//  Distributed under the Apache License, Version 2.0.
//  See the accompanying file LICENSE or http://www.apache.org/licenses/LICENSE-2.0.html
//
(function(){
    const ROOT = Script.resolvePath('').split("landingPad.js")[0];
    
    const DAY_DURATION = 104400; //D29
    var materialID = Uuid.NONE;
    
    this.preload = function(entityID) {
        let id;
        let properties;
        const renderWithZones = Entities.getEntityProperties(entityID, ["renderWithZones"]).renderWithZones;
        
        let hue = GetCurrentCycleValue(1, DAY_DURATION * 9);
        
        //==== TURNING TO ANTI-HUE =====
        hue += 0.5;
        if (hue >= 1.0) {
            hue -= 1.0;
        }
        //==============================
        
        let color = hslToRgb(hue, 1, 0.5);

        //Material

        var materialContent = {
            "materialVersion": 1,
            "materials": [
                    {
                        "name": "LIGHT",
                        "albedo": [(color[0]/255), (color[1]/255), (color[2]/255)],
                        "metallic": 0.001,
                        "unlit": true,
                        "cullFaceMode": "CULL_NONE",
                        "model": "hifi_pbr"
                    }
                ]
            };
        
        materialID = Entities.addEntity({
            "type": "Material",
            "parentID": entityID,
            "renderWithZones": renderWithZones,
            "localPosition": {"x": 0.0, "y": -10.0, "z": 0.0},
            "name": "lightPole material",
            "materialURL": "materialData",
            "dimensions": {"x": 10.0, "y": 10.0, "z": 10.0},
            "parentMaterialName": "[mat::LIGHT]",
            "priority": 2,
            "materialData": JSON.stringify(materialContent)
        },"local");

    };

    this.unload = function(entityID) {
        if (materialID !== Uuid.NONE) {
            Entities.deleteEntity(materialID);
            materialID = Uuid.NONE;
        }
    };


    function GetCurrentCycleValue(cyclelength, cycleduration) {
        const today = new Date();
        const todaySec = today.getTime() / 1000;
        const currentSec = todaySec % cycleduration;

        return (currentSec / cycleduration) * cyclelength;
    }

    /*
     * Converts an HSL color value to RGB.
     * Assumes h, s, and l are in [0, 1].
     * Returns r, g, and b in [0, 255].
     */
    function hslToRgb(h, s, l) {
        let r;
        let g;
        let b;

        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = function (p, q, t) {
                if (t < 0) {
                    t += 1;
                }
                if (t > 1) {
                    t -= 1;
                }
                if (t < 1 / 6) {
                    return p + (q - p) * 6 * t;
                }
                if (t < 1 / 2) {
                    return q;
                }
                if (t < 2 / 3) {
                    return p + (q - p) * (2 / 3 - t) * 6;
                }
                return p;
            };

            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;

            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }

        return [
            Math.round(r * 255),
            Math.round(g * 255),
            Math.round(b * 255)
        ];
    }

})

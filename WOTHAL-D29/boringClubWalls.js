//
//  boringClubWalls.js
//
//  Created by Alezia Kurdis on December 11th, 2026.
//  Copyright 2026, Overte e.V.
//
//  Wall testure changer for the Boring Club.
//
//  Distributed under the Apache License, Version 2.0.
//  See the accompanying file LICENSE or http://www.apache.org/licenses/LICENSE-2.0.html
//
(function(){ 
    var jsMainFileName = "boringClubWalls.js";
    var ROOT = Script.resolvePath('').split(jsMainFileName)[0];
    
    var D29_DAY_LENGTH = 104400;
    var UPDATE_TIMER_INTERVAL = (D29_DAY_LENGTH/(24 * 60)) * 1000;
    var processTimer = 0;
    
    var thisID;
    var thisRenderWithZones;

    var wallID = Uuid.NONE;
    
    this.preload = function(entityID) {
        //Generate the Clock text local entity.
        thisID = entityID;
        thisRenderWithZones = Entities.getEntityProperties(thisID, ["renderWithZones"] ).renderWithZones;

        updateWalls();
        
        var today = new Date();
        processTimer = today.getTime();
        Script.update.connect(myTimer);
    };

    this.unload = function(entityID) {
        shutdown();
    };

    function myTimer(deltaTime) {
        var today = new Date();
        if ((today.getTime() - processTimer) > UPDATE_TIMER_INTERVAL ) {

            updateWalls();

            today = new Date();
            processTimer = today.getTime();
        }  
    }


    function shutdown() {
        if (wallID !== Uuid.NONE){
            Entities.deleteEntity(wallID);
            wallID = Uuid.NONE;
        }
        Script.update.disconnect(myTimer);
    }

    function updateWalls() {
        var timeHour = Math.floor(GetCurrentCycleValue(24, D29_DAY_LENGTH));
        var hour = "";
        if (timeHour < 10) {
            hour = "0" + timeHour;
        } else {
            hour = "" + timeHour;
        }

        var materialContent = {
            "materialVersion": 1,
            "materials": [
                    {
                        "name": "WALLS",
                        "albedo": [1, 1, 1],
                        "albedoMap": ROOT + "/images/boring/" + hour + ".jpg",
                        "metallic": 0.001,
                        "roughness": 0.05,
                        "emissiveMap": ROOT + "/images/boring/" + hour + ".jpg",
                        "scattering": 0,
                        "unlit": false,
                        "cullFaceMode": "CULL_NONE",
                        "model": "hifi_pbr"
                    }
                ]
            };
        
        var tempID = Entities.addEntity({
            "type": "Material",
            "parentID": thisID,
            "renderWithZones": thisRenderWithZones,
            "localPosition": {"x": 0.0, "y": 0.0, "z": 0.0},
            "name": "Boring Club Walls Material",
            "materialURL": "materialData",
            "dimensions": {"x": 10.0, "y": 10.0, "z": 10.0},
            "parentMaterialName": "[mat::WALLS]",
            "priority": 2,
            "materialData": JSON.stringify(materialContent),
            "lifetime": 120
        },"local");

        if (wallID !== Uuid.NONE) {
            Entities.deleteEntity(wallID);
            wallID = Uuid.NONE;
        }
        wallID = tempID;
    } 
    
    // ################## CYLCE AND TIME FUNCTIONS ###########################
    function GetCurrentCycleValue(cyclelength, cycleduration){
		var today = new Date();
		var TodaySec = today.getTime()/1000;
		var CurrentSec = TodaySec%cycleduration;
		
		return (CurrentSec/cycleduration)*cyclelength;
		
	}
    
})

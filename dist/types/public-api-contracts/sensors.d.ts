import { z } from "zod";
declare const SensorSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<{
        firing: "firing";
        invalid: "invalid";
        ok: "ok";
        stopped: "stopped";
    }>;
    lastFiredAt: z.ZodNullable<z.ZodISODateTime>;
}, z.core.$strip>;
export type Sensor = z.infer<typeof SensorSchema>;
export declare const ListSensorsInputSchema: z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ListSensorsInput = z.infer<typeof ListSensorsInputSchema>;
export declare const ListSensorsOutputSchema: z.ZodObject<{
    sensors: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            firing: "firing";
            invalid: "invalid";
            ok: "ok";
            stopped: "stopped";
        }>;
        lastFiredAt: z.ZodNullable<z.ZodISODateTime>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ListSensorsOutput = z.infer<typeof ListSensorsOutputSchema>;
export declare const GetSensorInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    sensorId: z.ZodString;
}, z.core.$strip>;
export type GetSensorInput = z.infer<typeof GetSensorInputSchema>;
export declare const GetSensorOutputSchema: z.ZodObject<{
    sensor: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            firing: "firing";
            invalid: "invalid";
            ok: "ok";
            stopped: "stopped";
        }>;
        lastFiredAt: z.ZodNullable<z.ZodISODateTime>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type GetSensorOutput = z.infer<typeof GetSensorOutputSchema>;
export declare const listSensors: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    organizationId: z.ZodOptional<z.ZodString>;
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    sensors: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            firing: "firing";
            invalid: "invalid";
            ok: "ok";
            stopped: "stopped";
        }>;
        lastFiredAt: z.ZodNullable<z.ZodISODateTime>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const getSensor: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    sensorId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    sensor: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            firing: "firing";
            invalid: "invalid";
            ok: "ok";
            stopped: "stopped";
        }>;
        lastFiredAt: z.ZodNullable<z.ZodISODateTime>;
    }, z.core.$strip>;
}, z.core.$strip>, "api">;
export {};

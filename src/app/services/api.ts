import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api",
  withCredentials: true
});

// Gắn token vào header
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

//AUTH
export const loginAPI = (data: { email: string; password: string }) => {
  return api.post("/auth/login", data);
};

export const registerAPI = (data: any) => {
  return api.post("/auth/register", data);
};

//DEVICE
export const getDevicesAPI = () => {
  return api.get("/devices");
};

export const getDeviceByIdAPI = (id: number) => {
  return api.get(`/devices/${id}`);
};

export const createDeviceAPI = (data: any) => {
  return api.post("/devices", data);
};

export const updateDeviceAPI = (id: number, data: any) => {
  return api.put(`/devices/${id}`, data);
};

export const deleteDeviceAPI = (id: number) => {
  return api.delete(`/devices/${id}`);
};

//ZONE
export const getZonesAPI = () => {
  return api.get("/zones");
};

export const getZoneByIdAPI = (id: number) => {
  return api.get(`/zones/${id}`);
};

export const createZoneAPI = (data: any) => {
  return api.post("/zones", data);
};

export const updateZoneAPI = (id: number, data: any) => {
  return api.put(`/zones/${id}`, data);
};

export const deleteZoneAPI = (id: number) => {
  return api.delete(`/zones/${id}`);
};

//PERMISSION
// GET all operators
export const getOperatorsAPI = () => {
  return api.get("/permissions/operators");
};

  // GET operators assigned to a zone
export const getZoneOperatorsAPI = (zoneId: number) => {
  return api.get(`/permissions/zones/${zoneId}/operators`);
};

  // GET zones of an operator
export const getOperatorZonesAPI = (operatorId: number) => {
  return api.get(`/permissions/operators/${operatorId}/zones`);
};

  // ASSIGN operator to zone
export const assignZoneToOperatorAPI = (zoneId: number, operatorId: number) => {
  return api.post(`/permissions/zones/${zoneId}/operators/${operatorId}`);
};

  // REVOKE operator from zone
export const revokeZoneFromOperatorAPI = (zoneId: number, operatorId: number) => {
  return api.delete(`/permissions/zones/${zoneId}/operators/${operatorId}`);
};

  // REVOKE ALL zones from operator
export const revokeAllZonesFromOperatorAPI = (operatorId: number) => {
  return api.delete(`/permissions/operators/${operatorId}/zones`);
};

  // BATCH assign zones
export const batchAssignZonesAPI = (operatorId: number, zoneIds: number[]) => {
  return api.post(`/permissions/operators/${operatorId}/zones/batch`, {
    zoneIds,
  });
};

export const assignZoneAPI = (zoneId: number, operatorId: number) => {
  return api.post(`/permissions/zones/${zoneId}/operators/${operatorId}`);
};

//PLANTTYPE
export const getPlantsAPI = () => {
  return api.get("/plant-types");
};

export const getPlantByIdAPI = (id: number) => {
  return api.get(`/plant-types/${id}`);
};

export const createPlantAPI = (data: any) => {
  return api.post("/plant-types", data);
};

export const updatePlantAPI = (id: number, data: any) => {
  return api.put(`/plant-types/${id}`, data);
};

export const deletePlantAPI = (id: number) => {
  return api.delete(`/plant-types/${id}`);
};
//ACTIVITY LOGS
export const getActivityLogsAPI = (params?: any) => {
  return api.get("/activity-logs", { params });
}


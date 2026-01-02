import updateSystemJson from "../nodes/system/update-system.json?raw";
import installDockerJson from "../nodes/system/install-docker.json?raw";
import verifyDockerJson from "../nodes/system/verify-docker.json?raw";

export function loadNodes() {
  const updateSystem = JSON.parse(updateSystemJson);
  const installDocker = JSON.parse(installDockerJson);
  const verifyDocker = JSON.parse(verifyDockerJson);
  return [updateSystem, installDocker, verifyDocker];
}

'use strict';

const Homey = require('homey');

module.exports = class MyDevice extends Homey.Device {

  /**
   * onInit is called when the device is initialized.
   */
  async onInit() {
    const thingId = this.getData().id; // or this.getStoreValue('thingId')
    this.homey.app.subscribeDevice(thingId);
    this.log('MyDevice has been initialized');
  }

  async onShadowUpdate(reported) {
    if ('battery' in reported) await this.setCapabilityValue('alarm_battery', reported.battery <= 1000);
    if ('InputVal' in reported) {
      if (reported.InputVal.startsWith('0001')) {
        await this.homey.flow.getDeviceTriggerCard("single_press").trigger(this, {}, {});
      } else if (reported.InputVal.startsWith('0002')) {
        await this.homey.flow.getDeviceTriggerCard("double_press").trigger(this, {}, {});
      } else if (reported.InputVal.startsWith('0000')) {
        await this.homey.flow.getDeviceTriggerCard("long_press").trigger(this, {}, {});
      } else if (reported.InputVal.startsWith('00FF')) {
        await this.homey.flow.getDeviceTriggerCard("released").trigger(this, {}, {});
      }
    }
  }


  /**
   * onAdded is called when the user adds the device, called just after pairing.
   */
  async onAdded() {
    this.log('Smart Plug device has been added');
  }

  /**
   * onSettings is called when the user updates the device's settings.
   * @param {object} event the onSettings event data
   * @param {object} event.oldSettings The old settings object
   * @param {object} event.newSettings The new settings object
   * @param {string[]} event.changedKeys An array of keys changed since the previous version
   * @returns {Promise<string|void>} return a custom message that will be displayed
   */
  async onSettings({ oldSettings, newSettings, changedKeys }) {
    this.log('Smart Plug device settings where changed');
  }

  /**
   * onRenamed is called when the user updates the device's name.
   * This method can be used this to synchronise the name to the device.
   * @param {string} name The new name
   */
  async onRenamed(name) {
    this.log('Smart Plug device was renamed');
  }

  /**
   * onDeleted is called when the user deleted the device.
   */
  async onDeleted() {
    this.log('Smart Plug device has been deleted');
  }

  async onUninit() {
    const thingId = this.getData().id;
    this.homey.app.unsubscribeDevice(thingId);
  }

};

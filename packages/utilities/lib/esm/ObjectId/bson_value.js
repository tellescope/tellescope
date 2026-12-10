import { BSON_MAJOR_VERSION } from './constants';
/** @public */
export class BSONValue {
    /** @internal */
    get [Symbol.for('@@mdb.bson.version')]() {
        return BSON_MAJOR_VERSION;
    }
}
//# sourceMappingURL=bson_value.js.map
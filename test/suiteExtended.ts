import t from 'tap';
import {decode} from '../src/decoder.js';

t.test('#19 Decoder shared-string table must preserve literal stream order', t => {
    t.strictSame(
        decode(new Uint8Array([0x3a, 0x29, 0x0a, 0x02, 0xf8, 0x40, 0x61, 0x40, 0x61, 0x40, 0x62, 0x03, 0xf9,])),
        ['a', 'a', 'b', 'b'],
    );
    t.end();
});

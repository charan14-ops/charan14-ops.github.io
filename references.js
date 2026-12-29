// Source copies are covered by the MIT notices in assets/references.
const sources = {
  "ma": [
    "Mathumeena",
    "Out-of-order CPU pipeline",
    "https://github.com/Mathumeena-20/Out_Of_Order_CPU_Pipeline_Design",
    "ma-LICENSE.txt"
  ],
  "pr": [
    "Pranav Hegde",
    "RISC-V reorder buffer and register renaming",
    "https://github.com/pranavhegdee/ROB-and-Register-Renaming-for-OoO-RISC-V-Processor",
    "pr-LICENSE.txt"
  ],
  "cad": [
    "Nikash Kalyan Kumar",
    "Two-stage CMOS op-amp in Virtuoso",
    "https://github.com/Nikash6/CMOS-two-stage-operational-amplifier-Using-Cadance-Virtuoso",
    "virtuoso-license.txt"
  ],
  "ota": [
    "Arighna Mukherjee",
    "Two-stage Miller OTA in SKY130",
    "https://github.com/arighnamukherjeeofficial/sky130-two-stage-miller-ota",
    "amp-license.txt"
  ],
  "car": [
    "Gihan Pasindu",
    "Arduino Multifunctional Car",
    "https://github.com/gihanpasindu1/Arduino-Multifunctional-Car",
    "robot-license.txt"
  ]
};
const pics = {
  "core": [
    [
      "pipeline.png",
      "Pipeline diagram",
      "ma",
      "https://github.com/Mathumeena-20/Out_Of_Order_CPU_Pipeline_Design/blob/0a7e789362bfd6a4c63b079cd47dc1dd6c90cea1/Reports/Block_Diagram.png"
    ],
    [
      "rob-wave.png",
      "Reorder buffer waveform",
      "pr",
      "https://github.com/pranavhegdee/ROB-and-Register-Renaming-for-OoO-RISC-V-Processor/blob/7163255005953c7092594fafabc4c09f16de2f43/Waveform%20Analysis/Screenshot%202026-01-24%20201246.png"
    ],
    [
      "rename-wave.png",
      "Register renaming waveform",
      "pr",
      "https://github.com/pranavhegdee/ROB-and-Register-Renaming-for-OoO-RISC-V-Processor/blob/7163255005953c7092594fafabc4c09f16de2f43/Waveform%20Analysis/Screenshot%202026-01-24%20201233.png"
    ]
  ],
  "amp": [
    [
      "virtuoso-schematic.png",
      "Virtuoso schematic",
      "cad",
      "https://github.com/Nikash6/CMOS-two-stage-operational-amplifier-Using-Cadance-Virtuoso/blob/6af63c91da1b1b8ee2dcf3f685fcb51217690e8e/OPAMPCADANCE.png"
    ],
    [
      "virtuoso-layout.jpeg",
      "Virtuoso layout",
      "cad",
      "https://github.com/Nikash6/CMOS-two-stage-operational-amplifier-Using-Cadance-Virtuoso/blob/6af63c91da1b1b8ee2dcf3f685fcb51217690e8e/FinalLayout.jpeg"
    ],
    [
      "schematic.png",
      "Miller OTA schematic",
      "ota",
      "https://github.com/arighnamukherjeeofficial/sky130-two-stage-miller-ota/blob/0278462e7e16d6599d8d625ca2af6be3cc8e093d/docs/img/schematic.png"
    ],
    [
      "layout.png",
      "Annotated layout",
      "ota",
      "https://github.com/arighnamukherjeeofficial/sky130-two-stage-miller-ota/blob/0278462e7e16d6599d8d625ca2af6be3cc8e093d/docs/img/layout.png"
    ],
    [
      "bode.png",
      "Bode response",
      "ota",
      "https://github.com/arighnamukherjeeofficial/sky130-two-stage-miller-ota/blob/0278462e7e16d6599d8d625ca2af6be3cc8e093d/docs/img/bode.png"
    ]
  ],
  "robot": [
    [
      "robot-front.jpg",
      "Ultrasonic sensor assembly",
      "car",
      "https://github.com/gihanpasindu1/Arduino-Multifunctional-Car/blob/f4045993fea5232e58dc585fe3bdc43c2f4e2929/Docs/1.jpg"
    ],
    [
      "robot-top.jpg",
      "Top view",
      "car",
      "https://github.com/gihanpasindu1/Arduino-Multifunctional-Car/blob/f4045993fea5232e58dc585fe3bdc43c2f4e2929/Docs/3.jpg"
    ],
    [
      "robot-side.jpg",
      "Side view",
      "car",
      "https://github.com/gihanpasindu1/Arduino-Multifunctional-Car/blob/f4045993fea5232e58dc585fe3bdc43c2f4e2929/Docs/2.jpg"
    ],
    [
      "robot-wiring.png",
      "Wiring diagram",
      "car",
      "https://github.com/gihanpasindu1/Arduino-Multifunctional-Car/blob/f4045993fea5232e58dc585fe3bdc43c2f4e2929/Docs/Circuit_diagram.png"
    ]
  ],
  "bottle": [
    [
      "bottle.jpg",
      "Smart water bottle prototype"
    ],
    [
      "bottle-cad.jpg",
      "CAD model of the lower housing"
    ]
  ],
  "lig": [
    [
      "electrodes.jpg",
      "Four laser-written sensors on polyimide"
    ],
    [
      "four-probe.png",
      "Four-point probe for sheet resistance"
    ],
    [
      "fabrication.png",
      "Design and fabrication workflow"
    ],
    [
      "setup.png",
      "Cyclic voltammetry setup"
    ]
  ],
  "uv": [
    [
      "treatment-cv.jpg",
      "Voltage sweeps at 200 mV/s"
    ],
    [
      "resistance.jpg",
      "Sheet resistance by treatment time"
    ]
  ]
};
const files = {
  "core": [
    [
      "rob.v",
      "pr",
      "https://github.com/pranavhegdee/ROB-and-Register-Renaming-for-OoO-RISC-V-Processor/blob/7163255005953c7092594fafabc4c09f16de2f43/Project/srcs/rob.v",
      "`timescale 1ns / 1ps\n//////////////////////////////////////////////////////////////////////////////////\n// Company: \n// Engineer: \n// \n// Create Date: 21.01.2026 20:44:25\n// Design Name: \n// Module Name: rob\n// Project Name: \n// Target Devices: \n// Tool Versions: \n// Description: \n// \n// Dependencies: \n// \n// Revision:\n// Revision 0.01 - File Created\n// Additional Comments:\n// \n//////////////////////////////////////////////////////////////////////////////////\nmodule rob (\n    input  wire        clk,\n    input  wire        rst,\n    input  wire        alloc_en,\n    input  wire [4:0]  arch_rd,\n    input  wire [5:0]  phys_rd,\n    input  wire [5:0]  old_phys_rd,\n    input  wire        writes_rd,\n    output reg  [2:0]  alloc_tag,\n    output wire        rob_full,\n    output wire        rob_empty,\n    input  wire        wb_en,\n    input  wire [2:0]  wb_tag,\n    output reg         commit_en,\n    output reg  [4:0]  commit_arch_rd,\n    output reg  [5:0]  commit_phys_rd,\n    output reg         free_en,\n    output reg  [5:0]  free_phys_rd\n);\n\n    parameter ROB_SIZE = 8;\n    reg valid [0:ROB_SIZE-1];\n    reg ready [0:ROB_SIZE-1];\n    reg [4:0] arch_rd_q [0:ROB_SIZE-1];\n    reg [5:0] phys_rd_q [0:ROB_SIZE-1];\n    reg [5:0] old_phys_q[0:ROB_SIZE-1];\n    reg       wr_rd_q   [0:ROB_SIZE-1];\n    reg [2:0] head, tail;\n    reg [3:0] count;\n    integer i;\n    assign rob_full  = (count == ROB_SIZE);\n    assign rob_empty = (count == 0);\n    always @(posedge clk) begin\n        if (rst) begin\n            head <= 0; tail <= 0; count <= 0;\n            commit_en <= 0; free_en <= 0;\n            for (i = 0; i < ROB_SIZE; i = i + 1) begin\n                valid[i] <= 0;\n                ready[i] <= 0;\n            end\n        end else begin\n            commit_en <= 0;\n            free_en   <= 0;\n            if (valid[head] && ready[head]) begin\n                if (wr_rd_q[head] && arch_rd_q[head] != 0) begin\n                    commit_en <= 1;\n                    commit_arch_rd <= arch_rd_q[head];\n                    commit_phys_rd <= phys_rd_q[head];\n\n                    free_en <= 1;\n                    free_phys_rd <= old_phys_q[head];\n                end\n                valid[head] <= 0;\n                head <= head + 1;\n                count <= count - 1;\n            end\n\n    \n            if (wb_en)\n                ready[wb_tag] <= 1;\n\n            if (alloc_en && !rob_full) begin\n                valid[tail] <= 1;\n                ready[tail] <= 0;\n                arch_rd_q[tail] <= arch_rd;\n                phys_rd_q[tail] <= phys_rd;\n                old_phys_q[tail] <= old_phys_rd;\n                wr_rd_q[tail] <= writes_rd;\n                alloc_tag <= tail;\n                tail <= tail + 1;\n                count <= count + 1;\n            end\n        end\n    end\nendmodule\n\n\n\n\n\n"
    ],
    [
      "rob_tb.v",
      "pr",
      "https://github.com/pranavhegdee/ROB-and-Register-Renaming-for-OoO-RISC-V-Processor/blob/7163255005953c7092594fafabc4c09f16de2f43/Project/sim/rob_tb.v",
      "`timescale 1ns / 1ps\n//////////////////////////////////////////////////////////////////////////////////\n// Company: \n// Engineer: \n// \n// Create Date: 21.01.2026 22:19:08\n// Design Name: \n// Module Name: rob_tb\n// Project Name: \n// Target Devices: \n// Tool Versions: \n// Description: \n// \n// Dependencies: \n// \n// Revision:\n// Revision 0.01 - File Created\n// Additional Comments:\n// \n//////////////////////////////////////////////////////////////////////////////////\n\n\n\nmodule rob_tb;\n\n\n\n\n    // ---------------- CLOCK / RESET ----------------\n    reg clk = 0;\n    reg rst = 1;\n    always #5 clk = ~clk;\n\n    // ---------------- INSTRUCTION INPUT ----------------\n    reg [31:0] inst;\n    reg        inst_valid;\n\n    // ---------------- FRONTEND ----------------\n    wire        rename_en;\n    wire [4:0]  arch_rs1, arch_rs2, arch_rd;\n    wire        writes_rd;\n\n    frontend FE (\n        .inst(inst),\n        .inst_valid(inst_valid),\n        .rename_en(rename_en),\n        .arch_rs1(arch_rs1),\n        .arch_rs2(arch_rs2),\n        .arch_rd(arch_rd),\n        .writes_rd(writes_rd)\n    );\n\n    // ---------------- FREE LIST ----------------\n    wire [5:0] new_pr;\n    wire [5:0] free_phys_rd;\n    wire        free_en;\n\n    free_list FL (\n        .clk(clk),\n        .rst(rst),\n        .alloc_en(rename_en),\n        .free_pr(new_pr),\n        .free_en(free_en),\n        .free_pr_in(free_phys_rd)\n    );\n\n    // ---------------- RAT ----------------\n    wire [5:0] phys_rs1, phys_rs2;\n    wire [5:0] old_pr;\n\n    ratt RAT (\n        .clk(clk),\n        .rst(rst),\n        .rename_en(rename_en),\n        .arch_rs1(arch_rs1),\n        .arch_rs2(arch_rs2),\n        .arch_rd(arch_rd),\n        .new_pr(new_pr),\n        .phys_rs1(phys_rs1),\n        .phys_rs2(phys_rs2),\n        .old_pr(old_pr),\n        .commit_en(commit_en),\n        .commit_arch_rd(commit_arch_rd),\n        .commit_phys_rd(commit_phys_rd)\n    );\n\n    // ---------------- ROB ----------------\n    wire [2:0] alloc_tag;\n    wire rob_full, rob_empty;\n\n    reg  wb_en;\n    reg  [2:0] wb_tag;\n\n    wire commit_en;\n    wire [4:0] commit_arch_rd;\n    wire [5:0] commit_phys_rd;\n\n    rob ROB (\n        .clk(clk),\n        .rst(rst),\n        .alloc_en(rename_en),\n        .arch_rd(arch_rd),\n        .phys_rd(new_pr),\n        .old_phys_rd(old_pr),\n        .writes_rd(writes_rd),\n        .alloc_tag(alloc_tag),\n        .rob_full(rob_full),\n        .rob_empty(rob_empty),\n        .wb_en(wb_en),\n        .wb_tag(wb_tag),\n        .commit_en(commit_en),\n        .commit_arch_rd(commit_arch_rd),\n        .commit_phys_rd(commit_phys_rd),\n        .free_en(free_en),\n        .free_phys_rd(free_phys_rd)\n    );\n\n  \n    initial begin\n        inst = 0;\n        inst_valid = 0;\n        wb_en = 0;\n        wb_tag = 0;\n\n        // Reset\n        #20 rst = 0;\n\n       \n        // ADD x1, x2, x3\n        #10 inst = 32'h003100B3;\n            inst_valid = 1;\n        #10 inst_valid = 0;\n\n        // ADD x1, x4, x5 (WAW hazard)\n        #20 inst = 32'h005200B3;\n            inst_valid = 1;\n        #10 inst_valid = 0;\n\n       \n        // BEQ x1, x2 (no rd write)\n        #20 inst = 32'h00208063;\n            inst_valid = 1;\n        #10 inst_valid = 0;\n\n     \n        #30 wb_en = 1; wb_tag = 3'd1;   // ADD x1 (new) finishes first\n        #10 wb_en = 0;\n\n        #20 wb_en = 1; wb_tag = 3'd0;   // ADD x1 (old) finishes later\n        #10 wb_en = 0;\n\n        #20 wb_en = 1; wb_tag = 3'd2;   // BEQ finishes last\n        #10 wb_en = 0;\n\n        #200;\n        $finish;\n    end\n\nendmodule\n\n\n"
    ],
    [
      "cpu_top.sv",
      "ma",
      "https://github.com/Mathumeena-20/Out_Of_Order_CPU_Pipeline_Design/blob/0a7e789362bfd6a4c63b079cd47dc1dd6c90cea1/RTL/top/cpu_top.sv",
      "`timescale 1ns/1ps\n\n`include \"../common/defines.svh\"\n`include \"../common/macros.svh\"\n\nimport parameters_pkg::*;\nimport typedefs_pkg::*;\nimport enums_pkg::*;\n\nmodule cpu_top\n(\n    input logic clk,\n    input logic rst,\n\n    output logic [63:0] debug_pc,\n    output logic [63:0] debug_alu\n);\n\n    // =====================================================\n    // FETCH UNIT SIGNALS\n    // =====================================================\n\n    logic [63:0] pc;\n\n    logic [31:0] instruction;\n\n    // =====================================================\n    // PIPELINE VALID SIGNALS\n    // =====================================================\n\n    logic fetch_valid;\n    logic decode_valid;\n    logic execute_valid;\n    logic commit_valid;\n\n    // =====================================================\n    // PIPELINE REGISTERS\n    // =====================================================\n\n    logic [31:0] if_id_instr;\n    logic [31:0] id_ex_instr;\n    logic [31:0] ex_mem_instr;\n    logic [31:0] mem_wb_instr;\n\n    // =====================================================\n    // DECODE OUTPUTS\n    // =====================================================\n\n    logic [6:0] opcode;\n\n    logic [4:0] rd;\n    logic [2:0] funct3;\n\n    logic [4:0] rs1;\n    logic [4:0] rs2;\n\n    logic [6:0] funct7;\n\n    // =====================================================\n    // ALU RESULT\n    // =====================================================\n\n    logic [63:0] alu_result;\n\n    // =====================================================\n    // REGISTER FILE\n    // =====================================================\n\n    logic [63:0] regfile [0:31];\n\n    integer i;\n\n    // =====================================================\n    // FETCH UNIT\n    // =====================================================\n\n    fetch_unit u_fetch (\n\n        .clk(clk),\n        .rst(rst),\n\n        .stall(1'b0),\n        .flush(1'b0),\n\n        .branch_taken(1'b0),\n\n        .branch_target(64'd0),\n\n        .fetch_pc(pc),\n\n        .instruction(instruction)\n\n    );\n\n    // =====================================================\n    // DECODER\n    // =====================================================\n\n    decoder u_decode (\n\n        .instruction(if_id_instr),\n\n        .opcode(opcode),\n\n        .rd(rd),\n\n        .funct3(funct3),\n\n        .rs1(rs1),\n\n        .rs2(rs2),\n\n        .funct7(funct7)\n\n    );\n\n    // =====================================================\n    // RESERVATION STATION\n    // =====================================================\n\n    reservation_station u_rs (\n\n        .clk(clk),\n        .rst(rst),\n\n        .dispatch_en(decode_valid),\n\n        .src1_tag(6'd1),\n        .src2_tag(6'd2),\n        .dest_tag(6'd3),\n\n        .src1_ready(1'b1),\n        .src2_ready(1'b1),\n\n        .instruction(id_ex_instr),\n\n        .issue_grant(1'b0),\n\n        .issue_index(5'd0),\n\n        .rs_full()\n\n    );\n\n    // =====================================================\n    // PIPELINE REGISTERS\n    // =====================================================\n\n    always_ff @(posedge clk or posedge rst) begin\n\n        if (rst) begin\n\n            if_id_instr  <= 32'h00000013;\n            id_ex_instr  <= 32'h00000013;\n            ex_mem_instr <= 32'h00000013;\n            mem_wb_instr <= 32'h00000013;\n\n        end\n\n        else begin\n\n            if_id_instr  <= instruction;\n\n            id_ex_instr  <= if_id_instr;\n\n            ex_mem_instr <= id_ex_instr;\n\n            mem_wb_instr <= ex_mem_instr;\n\n        end\n\n    end\n\n    // =====================================================\n    // VALID PROPAGATION\n    // =====================================================\n\n    always_ff @(posedge clk or posedge rst) begin\n\n        if (rst) begin\n\n            fetch_valid   <= 1'b0;\n            decode_valid  <= 1'b0;\n            execute_valid <= 1'b0;\n            commit_valid  <= 1'b0;\n\n        end\n\n        else begin\n\n            fetch_valid   <= 1'b1;\n\n            decode_valid  <= fetch_valid;\n\n            execute_valid <= decode_valid;\n\n            commit_valid  <= execute_valid;\n\n        end\n\n    end\n\n    // =====================================================\n    // SIMPLE ALU\n    // =====================================================\n\n    always_comb begin\n\n        alu_result = 64'd0;\n\n        if (execute_valid)\n\n            alu_result =\n            {32'd0, ex_mem_instr} + 64'd16;\n\n    end\n\n    // =====================================================\n    // SIMPLE REGISTER WRITEBACK\n    // =====================================================\n\n    always_ff @(posedge clk or posedge rst) begin\n\n        if (rst) begin\n\n            for(i = 0; i < 32; i = i + 1)\n\n                regfile[i] <= 64'd0;\n\n        end\n\n        else begin\n\n            if(commit_valid)\n\n                regfile[rd] <= alu_result;\n\n        end\n\n    end\n\n // =====================================================\n    // DEBUG OUTPUTS\n    // =====================================================\n\n    assign debug_pc  = pc;\n\n    assign debug_alu = alu_result;\n\nendmodule"
    ]
  ],
  "amp": [
    [
      "ota.spice",
      "ota",
      "https://github.com/arighnamukherjeeofficial/sky130-two-stage-miller-ota/blob/0278462e7e16d6599d8d625ca2af6be3cc8e093d/sim/ota.spice",
      "* Two-stage Miller OTA, SKY130 1.8 V  (simulation view)\n* Pins: vinp vinn vout vdd vss ibias  (10 uA sunk INTO ibias from VDD)\n* W = total width, nf = number of fingers (same convention as Xschem/Magic).\n* Rz and Cc are the PDK devices used in the schematic and layout, so their\n* voltage and temperature dependence and their corner spread come from the PDK models:\n*   Rz = sky130_fd_pr__res_high_po_0p35 L=2.35  (3.30 kOhm at 27 C)\n*   Cc = sky130_fd_pr__cap_mim_m3_1 W=L=26.27   (1.40 pF)\n.subckt ota vinp vinn vout vdd vss ibias\nXM8 ibias ibias vss vss sky130_fd_pr__nfet_01v8 W=4  L=1 nf=2  mult=1 m=1\nXM5 tail  ibias vss vss sky130_fd_pr__nfet_01v8 W=8  L=1 nf=4  mult=1 m=1\nXM1 n1 vinn tail vss    sky130_fd_pr__nfet_01v8 W=40 L=1 nf=4  mult=1 m=1\nXM2 n2 vinp tail vss    sky130_fd_pr__nfet_01v8 W=40 L=1 nf=4  mult=1 m=1\nXM3 n1 n1 vdd vdd       sky130_fd_pr__pfet_01v8 W=20 L=1 nf=2  mult=1 m=1\nXM4 n2 n1 vdd vdd       sky130_fd_pr__pfet_01v8 W=20 L=1 nf=2  mult=1 m=1\nXM6 vout n2 vdd vdd     sky130_fd_pr__pfet_01v8 W=200 L=1 nf=20 mult=1 m=1\nXM7 vout ibias vss vss  sky130_fd_pr__nfet_01v8 W=40 L=1 nf=20 mult=1 m=1\nXR1 nz n2 vss sky130_fd_pr__res_high_po_0p35 L=2.35 mult=1 m=1\nXC1 nz vout sky130_fd_pr__cap_mim_m3_1 W=26.27 L=26.27 MF=1 m=1\n.ends ota\n"
    ]
  ],
  "robot": [
    [
      "robot.ino",
      "car",
      "https://github.com/gihanpasindu1/Arduino-Multifunctional-Car/blob/f4045993fea5232e58dc585fe3bdc43c2f4e2929/Arduino-Multifunctional-Car.ino",
      "#include <Servo.h>\n#include <NewPing.h>\n\nconst int LeftMotorForward  = 7;  \nconst int LeftMotorBackward = 6;  \nconst int RightMotorForward = 4;  \nconst int RightMotorBackward= 5;  \n\n#define trig_pin A1\n#define echo_pin A2\n#define maximum_distance 200\nNewPing sonar(trig_pin, echo_pin, maximum_distance);\n\nServo servo_motor;\n\n#define cliff_pin A3\nint cliffThreshold = 100;\n\n#define frontLight 11\n#define backLight 12\nbool frontLightOn = false;\nbool backLightOn  = false;\n\n#define redLED 8\n#define blueLED 9\nbool vipActive = false;\nunsigned long vipStartTime = 0;\n\nint mode = 0;\nint distance = 100;\nboolean goesForward = false;\n\nint motorSpeed = 150;\n\nunsigned long hornStartTime = 0;\nint hornStep = 0;\nbool hornActive = false;\n\nvoid setup() {\n  Serial.begin(9600);\n\n  pinMode(LeftMotorForward, OUTPUT);\n  pinMode(LeftMotorBackward, OUTPUT);\n  pinMode(RightMotorForward, OUTPUT);\n  pinMode(RightMotorBackward, OUTPUT);\n  pinMode(13, OUTPUT);\n\n  pinMode(cliff_pin, INPUT);\n  pinMode(frontLight, OUTPUT);\n  pinMode(backLight, OUTPUT);\n\n  pinMode(redLED, OUTPUT);\n  pinMode(blueLED, OUTPUT);\n\n  servo_motor.attach(10);\n  servo_motor.write(115);\n  delay(1000);\n\n  Serial.println(\"Car is in IDLE mode.\");\n}\n\nvoid loop() {\n  if (Serial.available()) {\n    char c = Serial.read();\n    Serial.print(\"Signal received: \"); Serial.println(c);\n    handleCommand(c);\n  }\n\n  updateReversHorn();\n\n  if (vipActive) {\n    runVIPPattern();\n    if (millis() - vipStartTime >= 5000) { \n      vipActive = false;\n      digitalWrite(redLED, LOW);\n      digitalWrite(blueLED, LOW);\n      Serial.println(\"VIP OFF (auto)\");\n    }\n    return;\n  }\n\n  distance = readPing();\n  int cliffValue = analogRead(cliff_pin);  \n  boolean cliffDetected = (cliffValue > cliffThreshold);  \n\n  if (cliffDetected) {\n    moveStop();\n    Serial.print(\"Cliff detected! Analog value: \");\n    Serial.println(cliffValue);\n    return;\n  }\n\n  if (mode == 2 && goesForward && distance <= 25) {\n    moveStop();\n    Serial.println(\"Obstacle detected in manual mode! Stopping.\");\n  }\n\n  if (mode == 1) {\n    autoMode();\n  }\n}\n\nvoid handleCommand(char c) {\n  if (c == 'I') { mode = 0; Serial.println(\"Mode: IDLE\"); moveStop(); }\n  if (c == 'A') { mode = 1; Serial.println(\"Mode: AUTO\"); }\n  if (c == 'M') { mode = 2; Serial.println(\"Mode: MANUAL\"); }\n\n  if (mode == 2) {\n    if (c == 'F') { \n      int cliffValue = analogRead(cliff_pin);\n      if (cliffValue <= cliffThreshold && distance > 25) moveForward(); \n      Serial.println(\"Manual: Forward\"); \n    }\n    if (c == 'B') { \n      moveBackward(); \n      startReversHorn();\n      Serial.println(\"Manual: Backward\"); \n    }\n    if (c == 'L') { turnLeftManual(); Serial.println(\"Manual: Left\"); }\n    if (c == 'R') { turnRightManual(); Serial.println(\"Manual: Right\"); }\n    if (c == 'S') { moveStop(); Serial.println(\"Manual: Stop\"); }\n    if (c == 'H') { horn();}\n  }\n\n  if (c == 'X') {\n    frontLightOn = !frontLightOn;\n    digitalWrite(frontLight, frontLightOn);\n    Serial.print(\"Front Light: \"); Serial.println(frontLightOn ? \"ON\" : \"OFF\");\n  }\n  if (c == 'Y') {\n    backLightOn = !backLightOn;\n    digitalWrite(backLight, backLightOn);\n    Serial.print(\"Back Light: \"); Serial.println(backLightOn ? \"ON\" : \"OFF\");\n  }\n\n  if (c == 'V') {\n    vipActive = true;\n    vipStartTime = millis();\n    Serial.println(\"VIP ON\");\n  }\n}\n\nvoid runVIPPattern() {\n  digitalWrite(redLED, HIGH);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, HIGH);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, HIGH);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, HIGH);\n  delay(75);\n  digitalWrite(redLED, HIGH);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, HIGH);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, HIGH);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, LOW);\n  delay(75);\n  digitalWrite(redLED, LOW);\n  digitalWrite(blueLED, HIGH);\n  delay(75);\n}\n\nvoid autoMode() {\n  int distanceRight = 0;\n  int distanceLeft = 0;\n\n  if (distance <= 45) {\n    moveStop();\n    delay(300);\n    moveBackward();\n    delay(400);\n    moveStop();\n    delay(300);\n\n    distanceRight = lookRight();\n    delay(300);\n    distanceLeft = lookLeft();\n    delay(300);\n\n    if (distanceRight >= distanceLeft) {\n      turnRight();\n      Serial.println(\"Auto: Turning Right\");\n    } else {\n      turnLeft();\n      Serial.println(\"Auto: Turning Left\");\n    }\n  } else {\n    moveForward();\n    Serial.println(\"Auto: Moving Forward\");\n  }\n}\n\nint lookRight() {\n  servo_motor.write(50);\n  delay(500);\n  int d = readPing();\n  servo_motor.write(115);\n  return d;\n}\n\nint lookLeft() {\n  servo_motor.write(170);\n  delay(500);\n  int d = readPing();\n  servo_motor.write(115);\n  return d;\n}\n\nint readPing() {\n  delay(50);\n  int cm = sonar.ping_cm();\n  if (cm == 0) cm = 250;\n  return cm;\n}\n\nvoid moveStop() {\n  analogWrite(LeftMotorForward, 0);\n  analogWrite(RightMotorForward, 0);\n  analogWrite(LeftMotorBackward, 0);\n  analogWrite(RightMotorBackward, 0);\n  goesForward = false;\n}\n\nvoid moveForward() {\n  analogWrite(LeftMotorForward, motorSpeed);\n  analogWrite(RightMotorForward, motorSpeed);\n  analogWrite(LeftMotorBackward, 0);\n  analogWrite(RightMotorBackward, 0);\n  goesForward = true;\n}\n\nvoid moveBackward() {\n  analogWrite(LeftMotorBackward, motorSpeed);\n  analogWrite(RightMotorBackward, motorSpeed);\n  analogWrite(LeftMotorForward, 0);\n  analogWrite(RightMotorForward, 0);\n  goesForward = false;\n}\n\nvoid turnRight() {\n  analogWrite(LeftMotorForward, motorSpeed);\n  analogWrite(RightMotorBackward, motorSpeed);\n  analogWrite(LeftMotorBackward, 0);\n  analogWrite(RightMotorForward, 0);\n  delay(250);\n  moveForward();\n}\n\nvoid turnLeft() {\n  analogWrite(LeftMotorBackward, motorSpeed);\n  analogWrite(RightMotorForward, motorSpeed);\n  analogWrite(LeftMotorForward, 0);\n  analogWrite(RightMotorBackward, 0);\n  delay(250);\n  moveForward();\n}\n\nvoid turnRightManual() {\n  analogWrite(LeftMotorForward, motorSpeed);\n  analogWrite(RightMotorBackward, motorSpeed);\n  analogWrite(LeftMotorBackward, 0);\n  analogWrite(RightMotorForward, 0);\n}\n\nvoid turnLeftManual() {\n  analogWrite(LeftMotorBackward, motorSpeed);\n  analogWrite(RightMotorForward, motorSpeed);\n  analogWrite(LeftMotorForward, 0);\n  analogWrite(RightMotorBackward, 0);\n}\n\nvoid startReversHorn() {\n  hornStartTime = millis();\n  hornStep = 0;\n  hornActive = true;\n}\n\nvoid updateReversHorn() {\n  if (!hornActive) return;\n\n  unsigned long now = millis();\n\n  switch(hornStep) {\n    case 0:\n      digitalWrite(13, HIGH);\n      hornStartTime = now;\n      hornStep = 1;\n      break;\n    case 1:\n      if (now - hornStartTime >= 600) {\n        digitalWrite(13, LOW);\n        hornStartTime = now;\n        hornStep = 2;\n      }\n      break;\n    case 2:\n      if (now - hornStartTime >= 600) {\n        digitalWrite(13, HIGH);\n        hornStartTime = now;\n        hornStep = 3;\n      }\n      break;\n    case 3:\n      if (now - hornStartTime >= 600) {\n        digitalWrite(13, LOW);\n        hornActive = false;\n      }\n      break;\n  }\n}\n\nvoid horn() {\n  digitalWrite(13, HIGH);\n  delay(100);\n  digitalWrite(13, LOW);\n  delay(100);\n  \n  digitalWrite(13, HIGH);\n  delay(300);\n  digitalWrite(13, LOW);\n  delay(100);\n  \n  for(int i = 0; i < 2; i++) {\n    digitalWrite(13, HIGH);\n    delay(100);\n    digitalWrite(13, LOW);\n    delay(100);\n  }\n}"
    ]
  ]
};

import { Composition, Folder, Still } from "remotion";
import "./fonts";
import { DEMO_SECONDS, DemoVideo } from "./DemoVideo";
import { Dollar1, DOLLAR1_FPS, DOLLAR1_FRAMES } from "./dollar1/Dollar1";
import { GrainPlate, spriteMetadata, SpriteStill } from "./Export";
import { Part1Cover } from "./part1/Cover";
import { Part1, PART1_FPS, PART1_FRAMES } from "./part1/Part1";
import { ImageScene } from "./scenes/ImageScene";
import { MirrorScene } from "./scenes/MirrorScene";
import { TitleScene } from "./scenes/TitleScene";
import { StyleBoard } from "./StyleBoard";
import { VIDEO } from "./theme";
import { WarEnd1, WAREND1_FPS, WAREND1_FRAMES } from "./warend1/WarEnd1";
import { WarEnd2, WAREND2_FPS, WAREND2_FRAMES } from "./warend2/WarEnd2";
import { WarEnd3, WAREND3_FPS, WAREND3_FRAMES } from "./warend3/WarEnd3";

const { fps, width, height } = VIDEO;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DemoVideo"
        component={DemoVideo}
        durationInFrames={
          (DEMO_SECONDS.title + DEMO_SECONDS.mirror - DEMO_SECONDS.fade) * fps
        }
        fps={fps}
        width={width}
        height={height}
      />

      <Folder name="Part1">
        <Composition
          id="Part1"
          component={Part1}
          durationInFrames={PART1_FRAMES}
          fps={PART1_FPS}
          width={width}
          height={height}
          defaultProps={{
            captions: true,
            grain: true,
            guides: false,
            audio: true,
            picture: true,
          }}
        />
        <Still
          id="Part1Cover"
          component={Part1Cover}
          width={width}
          height={height}
          defaultProps={{ grain: true }}
        />
      </Folder>

      <Folder name="WarEnd">
        <Composition
          id="WarEnd1"
          component={WarEnd1}
          durationInFrames={WAREND1_FRAMES}
          fps={WAREND1_FPS}
          width={width}
          height={height}
          defaultProps={{
            captions: true,
            grain: true,
            guides: false,
            audio: true,
            picture: true,
          }}
        />
        <Composition
          id="WarEnd2"
          component={WarEnd2}
          durationInFrames={WAREND2_FRAMES}
          fps={WAREND2_FPS}
          width={width}
          height={height}
          defaultProps={{
            captions: true,
            grain: true,
            guides: false,
            audio: true,
            picture: true,
          }}
        />
        <Composition
          id="WarEnd3"
          component={WarEnd3}
          durationInFrames={WAREND3_FRAMES}
          fps={WAREND3_FPS}
          width={width}
          height={height}
          defaultProps={{
            captions: true,
            grain: true,
            guides: false,
            audio: true,
            picture: true,
          }}
        />
      </Folder>

      <Folder name="Dollar">
        <Composition
          id="Dollar1"
          component={Dollar1}
          durationInFrames={DOLLAR1_FRAMES}
          fps={DOLLAR1_FPS}
          width={width}
          height={height}
          defaultProps={{
            captions: true,
            grain: true,
            guides: false,
            audio: true,
            picture: true,
          }}
        />
      </Folder>

      <Folder name="Scenes">
        <Composition
          id="MirrorScene"
          component={MirrorScene}
          durationInFrames={8 * fps}
          fps={fps}
          width={width}
          height={height}
          defaultProps={{ startSeconds: 3599, grain: true }}
        />
        <Composition
          id="TitleScene"
          component={TitleScene}
          durationInFrames={3 * fps}
          fps={fps}
          width={width}
          height={height}
          defaultProps={{
            title: "Последний час",
            kicker: "00:59:59",
            grain: true,
          }}
        />
        <Composition
          id="ImageScene"
          component={ImageScene}
          durationInFrames={5 * fps}
          fps={fps}
          width={width}
          height={height}
          defaultProps={{
            src: "reference/reference.png",
            from: { scale: 1 },
            to: { scale: 1.08 },
            origin: "46% 36%",
            grain: 2,
            vignette: 0,
          }}
        />
      </Folder>

      <Folder name="Style">
        <Still
          id="StyleBoard"
          component={StyleBoard}
          width={2400}
          height={1500}
        />
      </Folder>

      <Folder name="Export">
        <Still
          id="Sprite"
          component={SpriteStill}
          width={440}
          height={920}
          defaultProps={{ name: "character-front-scared" }}
          calculateMetadata={spriteMetadata}
        />
        <Composition
          id="GrainPlate"
          component={GrainPlate}
          durationInFrames={4 * fps}
          fps={fps}
          width={width}
          height={height}
          defaultProps={{ strength: 5 }}
        />
      </Folder>
    </>
  );
};
